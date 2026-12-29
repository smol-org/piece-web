import { cn } from '@/utils/cn'
import { card } from './card.styles'
import type { CardBodyProps } from './card.types'

export function CardBody({ children, className }: CardBodyProps) {
  const styles = card()

  return <div className={cn(styles.body(), className)}>{children}</div>
}
