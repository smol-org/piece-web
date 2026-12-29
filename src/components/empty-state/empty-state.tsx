import { IconSlot } from '@/components/icon'
import { cn } from '@/utils/cn'
import { emptyState } from './empty-state.styles'
import type { EmptyStateProps } from './empty-state.types'

const iconSizes = { sm: 18, md: 24, lg: 32 }

export function EmptyState({ title, description, icon, actions, size = 'md', className }: EmptyStateProps) {
  const styles = emptyState({ size })
  return (
    <div className={cn(styles.base(), className)}>
      {icon ? (
        <div className={styles.icon()} aria-hidden="true">
          <IconSlot icon={icon} size={iconSizes[size]} />
        </div>
      ) : null}
      <div className="flex flex-col items-center gap-1">
        <p className={styles.title()}>{title}</p>
        {description ? <p className={styles.description()}>{description}</p> : null}
      </div>
      {actions ? <div className={styles.actions()}>{actions}</div> : null}
    </div>
  )
}
