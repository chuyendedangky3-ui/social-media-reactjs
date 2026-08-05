import apiClient from '@/api/axios'
import type {
  CreatePostCommentRequest,
  CreatePostRequest,
  PostCommentItem,
  PostCommentListResponse,
  PostItem,
  PostListResponse,
} from '@/types/post.types'
import { logger } from '@/utils/logger'

interface ListPostQuery {
  page?: number
  size?: number
  mode?: 'feed' | 'latest'
}

interface ListCommentQuery {
  page?: number
  size?: number
}

export const postApi = {
  async createPost(payload: CreatePostRequest): Promise<PostItem> {
    try {
      const response = await apiClient.post<PostItem>('/posts', payload)
      return response.data
    } catch (error) {
      logger.error('Tạo bài viết thất bại', { error, payload })
      throw error
    }
  },

  async listPosts(query: ListPostQuery = {}): Promise<PostListResponse> {
    const { page = 0, size = 10, mode = 'feed' } = query
    try {
      const response = await apiClient.get<PostListResponse>('/posts', {
        params: { page, size, mode },
      })
      return response.data
    } catch (error) {
      logger.error('Lấy danh sách bài viết thất bại', { error, query: { page, size, mode } })
      throw error
    }
  },

  async listComments(postId: string, query: ListCommentQuery = {}): Promise<PostCommentListResponse> {
    const { page = 0, size = 10 } = query
    try {
      const response = await apiClient.get<PostCommentListResponse>(`/posts/${postId}/comments`, {
        params: { page, size },
      })
      return response.data
    } catch (error) {
      logger.error('Lấy danh sách bình luận thất bại', { error, postId, query: { page, size } })
      throw error
    }
  },

  async createComment(postId: string, payload: CreatePostCommentRequest): Promise<PostCommentItem> {
    try {
      const response = await apiClient.post<PostCommentItem>(`/posts/${postId}/comments`, payload)
      return response.data
    } catch (error) {
      logger.error('Tạo bình luận thất bại', { error, postId, payload })
      throw error
    }
  },
}
