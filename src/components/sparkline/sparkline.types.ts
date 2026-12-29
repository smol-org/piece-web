import type { Color } from '@/types/shared'

export interface SparklineProps {
  data: readonly number[]
  // Describes what the line shows, e.g. "CPU usage, last 10 minutes".
  'aria-label': string
  color?: Color
  height?: number
  // Fixed y domain. Defaults to 0 up to the data's max, so small wobbles
  // don't look like huge swings.
  min?: number
  max?: number
  showArea?: boolean
  // Tooltip text for a hovered point.
  formatValue?: (value: number, index: number) => string
  labels?: readonly string[]
  className?: string
}
