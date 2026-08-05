export interface PageMeta {
  page: number
  size: number
  totalItems: number
  totalPages: number
  hasNext: boolean
}

export interface PostTag {
  id: string
  taggedUserId: string
  taggedUsername: string
}

export interface PostItem {
  id: string
  title: string
  content: string
  authorId: string
  authorUsername: string
  tags: PostTag[]
  createdAt: string
  updatedAt: string
}

export interface PostListResponse {
  items: PostItem[]
  pagination: PageMeta
}

export interface CreatePostRequest {
  title: string
  content: string
}

export interface PostCommentTag {
  id: string
  taggedUserId: string
  taggedUsername: string
}

export interface PostCommentItem {
  id: string
  postId: string
  authorId: string
  authorUsername: string
  content: string
  tags: PostCommentTag[]
  createdAt: string
  updatedAt: string
}

export interface PostCommentListResponse {
  items: PostCommentItem[]
  pagination: PageMeta
}

export interface CreatePostCommentRequest {
  content: string
}
