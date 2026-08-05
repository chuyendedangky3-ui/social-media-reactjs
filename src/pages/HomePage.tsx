import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { postApi } from '@/api/post.api'
import { getApiErrorMessage } from '@/utils/apiError'
import { logger } from '@/utils/logger'
import type { PageMeta, PostCommentItem, PostItem } from '@/types/post.types'

/** Trang chủ — hiển thị sau khi đăng nhập */
export const HomePage = () => {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const [posts, setPosts] = useState<PostItem[]>([])
  const [postPagination, setPostPagination] = useState<PageMeta | null>(null)
  const [isPostLoading, setIsPostLoading] = useState(true)
  const [isLoadMorePostsLoading, setIsLoadMorePostsLoading] = useState(false)
  const [postError, setPostError] = useState<string | null>(null)

  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostContent, setNewPostContent] = useState('')
  const [postFormError, setPostFormError] = useState<string | null>(null)
  const [isCreatingPost, setIsCreatingPost] = useState(false)

  const [openedComments, setOpenedComments] = useState<Record<string, boolean>>({})
  const [commentByPost, setCommentByPost] = useState<Record<string, PostCommentItem[]>>({})
  const [commentPaginationByPost, setCommentPaginationByPost] = useState<Record<string, PageMeta | null>>({})
  const [commentErrorByPost, setCommentErrorByPost] = useState<Record<string, string | null>>({})
  const [commentDraftByPost, setCommentDraftByPost] = useState<Record<string, string>>({})
  const [isCommentLoadingByPost, setIsCommentLoadingByPost] = useState<Record<string, boolean>>({})
  const [isCommentSubmittingByPost, setIsCommentSubmittingByPost] = useState<Record<string, boolean>>({})

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.language === 'vi' ? 'vi-VN' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    [i18n.language],
  )

  const loadPosts = useCallback(async (page = 0) => {
    const isLoadMore = page > 0
    if (isLoadMore) {
      setIsLoadMorePostsLoading(true)
    } else {
      setIsPostLoading(true)
      setPostError(null)
    }

    try {
      const response = await postApi.listPosts({ page, size: 10, mode: 'feed' })
      setPosts((prev) => (isLoadMore ? [...prev, ...response.items] : response.items))
      setPostPagination(response.pagination)
      logger.info('Đã tải danh sách bài viết', { page, totalItems: response.pagination.totalItems })
    } catch (error) {
      logger.error('Không thể tải danh sách bài viết', error)
      setPostError(t('post.errors.loadPostsFailed'))
    } finally {
      setIsPostLoading(false)
      setIsLoadMorePostsLoading(false)
    }
  }, [t])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadPosts()
    }, 0)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [loadPosts])

  const validatePostForm = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      setPostFormError(t('post.errors.requiredPostFields'))
      return false
    }
    setPostFormError(null)
    return true
  }

  const onCreatePost = async (event: FormEvent) => {
    event.preventDefault()
    if (!validatePostForm()) return

    setIsCreatingPost(true)
    try {
      const createdPost = await postApi.createPost({
        title: newPostTitle.trim(),
        content: newPostContent.trim(),
      })
      setPosts((prev) => [createdPost, ...prev])
      setNewPostTitle('')
      setNewPostContent('')
      setPostFormError(null)
      logger.info('Tạo bài viết thành công', { postId: createdPost.id })
    } catch (error) {
      const message = getApiErrorMessage(error, t('post.errors.createPostFailed'))
      setPostFormError(message)
      logger.error('Tạo bài viết thất bại ở UI', error)
    } finally {
      setIsCreatingPost(false)
    }
  }

  const loadComments = async (postId: string, page = 0) => {
    setIsCommentLoadingByPost((prev) => ({ ...prev, [postId]: true }))
    setCommentErrorByPost((prev) => ({ ...prev, [postId]: null }))

    try {
      const response = await postApi.listComments(postId, { page, size: 10 })
      setCommentByPost((prev) => ({
        ...prev,
        [postId]: page > 0 ? [...(prev[postId] ?? []), ...response.items] : response.items,
      }))
      setCommentPaginationByPost((prev) => ({ ...prev, [postId]: response.pagination }))
      logger.info('Đã tải danh sách bình luận', {
        postId,
        page,
        totalItems: response.pagination.totalItems,
      })
    } catch (error) {
      logger.error('Không thể tải bình luận', { postId, error })
      setCommentErrorByPost((prev) => ({ ...prev, [postId]: t('post.errors.loadCommentsFailed') }))
    } finally {
      setIsCommentLoadingByPost((prev) => ({ ...prev, [postId]: false }))
    }
  }

  const onToggleComments = (postId: string) => {
    const shouldOpen = !openedComments[postId]
    setOpenedComments((prev) => ({ ...prev, [postId]: shouldOpen }))

    if (shouldOpen && !(commentByPost[postId]?.length > 0)) {
      void loadComments(postId)
    }
  }

  const onSubmitComment = async (event: FormEvent, postId: string) => {
    event.preventDefault()
    const draft = commentDraftByPost[postId] ?? ''
    if (!draft.trim()) {
      setCommentErrorByPost((prev) => ({ ...prev, [postId]: t('post.errors.commentRequired') }))
      return
    }

    setIsCommentSubmittingByPost((prev) => ({ ...prev, [postId]: true }))
    try {
      const createdComment = await postApi.createComment(postId, { content: draft.trim() })
      setCommentByPost((prev) => ({
        ...prev,
        [postId]: [createdComment, ...(prev[postId] ?? [])],
      }))
      setCommentDraftByPost((prev) => ({ ...prev, [postId]: '' }))
      setCommentErrorByPost((prev) => ({ ...prev, [postId]: null }))
      logger.info('Tạo bình luận thành công', { postId, commentId: createdComment.id })
    } catch (error) {
      const message = getApiErrorMessage(error, t('post.errors.createCommentFailed'))
      setCommentErrorByPost((prev) => ({ ...prev, [postId]: message }))
      logger.error('Tạo bình luận thất bại ở UI', { postId, error })
    } finally {
      setIsCommentSubmittingByPost((prev) => ({ ...prev, [postId]: false }))
    }
  }

  const onLoadMorePosts = () => {
    if (!postPagination?.hasNext) return
    void loadPosts(postPagination.page + 1)
  }

  const onLoadMoreComments = (postId: string) => {
    const pagination = commentPaginationByPost[postId]
    if (!pagination?.hasNext) return
    void loadComments(postId, pagination.page + 1)
  }

  return (
    <div className="home-page">
      <section className="home-page__hero">
        <h1 className="home-page__title">{t('post.feedTitle')}</h1>
        <p className="home-page__welcome">
          {t('home.welcome', { name: user?.name ?? user?.username ?? 'User' })}
        </p>
        <p className="home-page__description">{t('post.feedDescription')}</p>
      </section>

      <Card title={t('post.createTitle')} subtitle={t('post.createSubtitle')}>
        <form className="post-create-form" onSubmit={onCreatePost} noValidate>
          {postFormError ? <div className="auth-form__alert">{postFormError}</div> : null}
          <Input
            label={t('post.fields.title')}
            name="title"
            value={newPostTitle}
            onChange={(event) => setNewPostTitle(event.target.value)}
            maxLength={200}
            placeholder={t('post.placeholders.title')}
          />
          <div className="form-field">
            <label htmlFor="post-content" className="form-field__label">
              {t('post.fields.content')}
            </label>
            <textarea
              id="post-content"
              className="post-create-form__textarea"
              value={newPostContent}
              onChange={(event) => setNewPostContent(event.target.value)}
              maxLength={5000}
              placeholder={t('post.placeholders.content')}
            />
          </div>
          <Button type="submit" isLoading={isCreatingPost}>
            {t('post.actions.createPost')}
          </Button>
        </form>
      </Card>

      <section className="post-feed">
        {isPostLoading ? (
          <div className="post-feed__loading">
            <LoadingSpinner />
          </div>
        ) : null}

        {!isPostLoading && postError ? <div className="auth-form__alert">{postError}</div> : null}

        {!isPostLoading && !postError && posts.length === 0 ? (
          <Card>
            <p className="post-feed__empty">{t('post.emptyFeed')}</p>
          </Card>
        ) : null}

        {!isPostLoading && !postError
          ? posts.map((post) => (
              <Card key={post.id} className="post-item">
                <article className="post-item__content">
                  <header className="post-item__header">
                    <h3 className="post-item__title">{post.title}</h3>
                    <p className="post-item__meta">
                      {t('post.createdBy', {
                        username: post.authorUsername,
                        time: formatter.format(new Date(post.createdAt)),
                      })}
                    </p>
                  </header>

                  <p className="post-item__body">{post.content}</p>

                  <div className="post-item__actions">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onToggleComments(post.id)}
                    >
                      {openedComments[post.id] ? t('post.actions.hideComments') : t('post.actions.showComments')}
                    </Button>
                  </div>

                  {openedComments[post.id] ? (
                    <section className="post-comments">
                      <form
                        className="post-comments__form"
                        onSubmit={(event) => onSubmitComment(event, post.id)}
                        noValidate
                      >
                        <div className="form-field">
                          <label htmlFor={`comment-${post.id}`} className="form-field__label">
                            {t('post.fields.comment')}
                          </label>
                          <textarea
                            id={`comment-${post.id}`}
                            className="post-create-form__textarea"
                            value={commentDraftByPost[post.id] ?? ''}
                            onChange={(event) =>
                              setCommentDraftByPost((prev) => ({
                                ...prev,
                                [post.id]: event.target.value,
                              }))
                            }
                            maxLength={1000}
                            placeholder={t('post.placeholders.comment')}
                          />
                        </div>
                        <Button
                          type="submit"
                          size="sm"
                          isLoading={isCommentSubmittingByPost[post.id] ?? false}
                        >
                          {t('post.actions.comment')}
                        </Button>
                      </form>

                      {commentErrorByPost[post.id] ? (
                        <div className="auth-form__alert">{commentErrorByPost[post.id]}</div>
                      ) : null}

                      {isCommentLoadingByPost[post.id] ? (
                        <div className="post-comments__loading">
                          <LoadingSpinner />
                        </div>
                      ) : null}

                      {!isCommentLoadingByPost[post.id] && (commentByPost[post.id]?.length ?? 0) === 0 ? (
                        <p className="post-comments__empty">{t('post.emptyComments')}</p>
                      ) : null}

                      {(commentByPost[post.id] ?? []).map((comment) => (
                        <article key={comment.id} className="post-comment-item">
                          <p className="post-comment-item__meta">
                            {t('post.commentedBy', {
                              username: comment.authorUsername,
                              time: formatter.format(new Date(comment.createdAt)),
                            })}
                          </p>
                          <p className="post-comment-item__content">{comment.content}</p>
                        </article>
                      ))}

                      {commentPaginationByPost[post.id]?.hasNext ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onLoadMoreComments(post.id)}
                          isLoading={isCommentLoadingByPost[post.id] ?? false}
                        >
                          {t('post.actions.loadMoreComments')}
                        </Button>
                      ) : null}
                    </section>
                  ) : null}
                </article>
              </Card>
            ))
          : null}

        {postPagination?.hasNext ? (
          <div className="post-feed__load-more">
            <Button type="button" variant="secondary" onClick={onLoadMorePosts} isLoading={isLoadMorePostsLoading}>
              {t('post.actions.loadMorePosts')}
            </Button>
          </div>
        ) : null}
      </section>
    </div>
  )
}
