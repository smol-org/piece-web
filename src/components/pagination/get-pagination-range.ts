export type PaginationRangeItem = number | 'ellipsis-start' | 'ellipsis-end'

export function getPaginationRange(page: number, total: number, siblings = 1): PaginationRangeItem[] {
  const totalVisible = siblings * 2 + 5

  if (total <= totalVisible) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  const leftSibling = Math.max(page - siblings, 1)
  const rightSibling = Math.min(page + siblings, total)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < total - 1

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = Array.from({ length: 3 + siblings * 2 }, (_, index) => index + 1)
    return [...leftRange, 'ellipsis-end', total]
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = Array.from({ length: 3 + siblings * 2 }, (_, index) => total - (3 + siblings * 2) + index + 1)
    return [1, 'ellipsis-start', ...rightRange]
  }

  const middleRange = Array.from({ length: rightSibling - leftSibling + 1 }, (_, index) => leftSibling + index)
  return [1, 'ellipsis-start', ...middleRange, 'ellipsis-end', total]
}
