import { cn } from '@/utils/cn'
import { card } from './card.styles'
import type { CardHeaderProps } from './card.types'

export function CardHeader({ children, className }: CardHeaderProps) {
  const styles = card()

  return <div className={cn(styles.header(), className)}>{children}</div>
}
