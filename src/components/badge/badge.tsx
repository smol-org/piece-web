import { cn } from '@/utils/cn'
import { badge } from './badge.styles'
import type { BadgeProps } from './badge.types'

export function Badge(props: BadgeProps) {
  const { children, content, color, size, placement, isDot, isInvisible, className } = props

  const styles = badge({ color, size, placement, isDot, isInvisible })

  return (
    <span className={cn(styles.base(), className)}>
      {children}
      <span className={styles.content()}>{isDot ? null : content}</span>
    </span>
  )
}
