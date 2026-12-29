export interface PaginationProps {
  total: number
  page: number
  onChange: (page: number) => void
  siblings?: number
  isDisabled?: boolean
  className?: string
}
