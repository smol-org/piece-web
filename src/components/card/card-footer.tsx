import { cn } from '@/utils/cn'
import { card } from './card.styles'
import type { CardFooterProps } from './card.types'

export function CardFooter({ children, className }: CardFooterProps) {
  const styles = card()

  return <div className={cn(styles.footer(), className)}>{children}</div>
}
