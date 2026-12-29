import { useProgressBar } from 'react-aria'
import { cn } from '@/utils/cn'
import { clampPercentage } from './clamp-percentage'
import { progress } from './progress.styles'
import type { ProgressProps } from './progress.types'

export function Progress(props: ProgressProps) {
  const { color, size, showValueLabel = false, className, ...ariaProps } = props
  const { value = 0, minValue = 0, maxValue = 100, isIndeterminate, label } = ariaProps

  const percentage = clampPercentage(value, minValue, maxValue)
  const valueLabel = ariaProps.valueLabel ?? `${Math.round(percentage)}%`

  // react-aria divides by the range itself and announces "NaN%" when it is empty.
  const isEmptyRange = maxValue <= minValue
  const { progressBarProps, labelProps } = useProgressBar(isEmptyRange ? { ...ariaProps, valueLabel } : ariaProps)

  const styles = progress({ color, size })

  return (
    <div className={cn(styles.base(), className)}>
      {label || showValueLabel ? (
        <div className={styles.labelRow()}>
          {label ? (
            <span {...labelProps} className={styles.label()}>
              {label}
            </span>
          ) : null}
          {showValueLabel && !isIndeterminate ? <span className={styles.valueLabel()}>{valueLabel}</span> : null}
        </div>
      ) : null}
      <div {...progressBarProps} className={styles.track()}>
        {isIndeterminate ? (
          <div className={cn(styles.indeterminateFill(), 'animate-indeterminate')} />
        ) : (
          <div className={styles.fill()} style={{ width: `${percentage}%` }} />
        )}
      </div>
    </div>
  )
}
