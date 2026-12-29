import type { Color } from '@/types/shared'

export interface LineChartProps {
  // Evenly spaced. Null leaves a gap in the line.
  data: readonly (number | null)[]
  // Describes what the line shows, e.g. "CPU usage, last hour".
  'aria-label': string
  // One per point, for the tooltip and the screen reader table.
  labels?: readonly string[]
  // Spread out under the plot, from the first point to the last.
  axisLabels?: readonly string[]
  color?: Color
  height?: number
  // Defaults to 0 up to the data's max.
  min?: number
  max?: number
  // Values that get a line and a label. Defaults to the bottom, middle and top.
  ticks?: readonly number[]
  formatTick?: (value: number) => string
  // Tooltip text for a hovered point.
  formatValue?: (value: number, index: number) => string
  className?: string
}
