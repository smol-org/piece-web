import { cn } from '@/utils/cn'
import { skeleton } from './skeleton.styles'
import type { SkeletonProps } from './skeleton.types'

export function Skeleton({ children, isLoaded = false, className }: SkeletonProps) {
  if (isLoaded) {
    return children
  }

  return (
    <div className={cn(skeleton(), className)} aria-hidden="true">
      <div className="invisible">{children}</div>
    </div>
  )
}
