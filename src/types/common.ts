export interface ApiResponse {
  code: number
  message: string
  data: any
}

/**
 * @description Corresponds to the PaginationDto schema.
 * Holds metadata for paginated responses.
 */
export interface PaginationDto {
  currentPage: number
  pageSize: number
  total: number
  totalPages: number
}
