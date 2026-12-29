import { cn } from '@/utils/cn'
import { barList } from './bar-list.styles'
import type { BarListProps } from './bar-list.types'

// Every row prints its value, so the bars only carry the comparison and
// nothing is readable by colour alone.
export function BarList(props: BarListProps) {
  const { items, color, max, formatValue, className } = props
  const styles = barList({ color })
  const top = max ?? Math.max(1, ...items.map((i) => i.value))

  return (
    <ul className={cn(styles.base(), className)} aria-label={props['aria-label']}>
      {items.map((item) => (
        <li key={item.key} className={styles.item()}>
          <div className={styles.row()}>
            <span className={styles.label()}>{item.label}</span>
            <span className={styles.value()}>{formatValue ? formatValue(item.value) : item.value}</span>
          </div>
          <div className={styles.track()} aria-hidden="true">
            {item.value > 0 ? <div className={styles.bar()} style={{ width: `${top > 0 ? (Math.min(item.value, top) / top) * 100 : 0}%` }} /> : null}
          </div>
        </li>
      ))}
    </ul>
  )
}
