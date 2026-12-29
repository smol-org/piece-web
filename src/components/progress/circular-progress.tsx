import { useProgressBar } from 'react-aria'
import { cn } from '@/utils/cn'
import { clampPercentage } from './clamp-percentage'
import { circularProgress } from './progress.styles'
import type { CircularProgressProps } from './progress.types'

const SIZE_CONFIG = {
  sm: { diameter: 48, strokeWidth: 4 },
  md: { diameter: 64, strokeWidth: 5 },
  lg: { diameter: 80, strokeWidth: 6 },
} as const

export function CircularProgress(props: CircularProgressProps) {
  const { color, size = 'md', showValueLabel = false, className, ...ariaProps } = props
  const { value = 0, minValue = 0, maxValue = 100, isIndeterminate, label } = ariaProps

  const { progressBarProps, labelProps } = useProgressBar(ariaProps)

  const { diameter, strokeWidth } = SIZE_CONFIG[size]
  const radius = (diameter - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = clampPercentage(value, minValue, maxValue)
  const valueLabel = ariaProps.valueLabel ?? `${Math.round(percentage)}%`

  const styles = circularProgress({ color, size })

  return (
    <div className={cn(styles.base(), className)}>
      {label ? (
        <span {...labelProps} className="text-sm font-medium text-foreground">
          {label}
        </span>
      ) : null}
      <div className="relative inline-flex">
        <svg
          {...progressBarProps}
          viewBox={`0 0 ${diameter} ${diameter}`}
          className={cn(styles.svg(), isIndeterminate && 'animate-spin')}
        >
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className={styles.track()}
          />
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isIndeterminate ? circumference * 0.75 : circumference * (1 - percentage / 100)}
            className={styles.fill()}
          />
        </svg>
        {showValueLabel && !isIndeterminate ? (
          <span className={cn(styles.valueLabel(), 'absolute inset-0 flex items-center justify-center')}>
            {valueLabel}
          </span>
        ) : null}
      </div>
    </div>
  )
}
