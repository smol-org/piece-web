import { IconSlot } from '@/components/icon'
import { cn } from '@/utils/cn'
import { statCard } from './stat-card.styles'
import type { StatCardProps } from './stat-card.types'

export function StatCard(props: StatCardProps) {
  const { label, value, description, icon, delta, trend = 'neutral', upIsGood = true, chart, className } = props
  const tone = trend === 'neutral' ? 'neutral' : (trend === 'up') === upIsGood ? 'good' : 'bad'
  const styles = statCard({ tone })

  return (
    <div className={cn(styles.base(), className)}>
      <div className={styles.header()}>
        <span className={styles.label()}>{label}</span>
        {icon ? (
          <span className={styles.icon()} aria-hidden="true">
            <IconSlot icon={icon} size={18} />
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-0.5">
        <div className={styles.valueRow()}>
          <span className={styles.value()}>{value}</span>
          {description ? <span className={styles.description()}>{description}</span> : null}
        </div>
        {delta ? <span className={styles.delta()}>{delta}</span> : null}
      </div>
      {chart ? <div className={styles.chart()}>{chart}</div> : null}
    </div>
  )
}
