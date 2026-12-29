import type { Color } from '@/types/shared'

export interface BarChartProps {
  data: readonly number[]
  // Describes what the bars show, e.g. "Commands per day, last 14 days".
  'aria-label': string
  // One per bar. As many as fit are printed under the axis, every one shows
  // in the tooltip and the screen reader table.
  labels?: readonly string[]
  color?: Color
  height?: number
  // Fixed top of the scale. Defaults to a round number above the highest bar.
  max?: number
  // Values that get a line and a label. Defaults to the bottom, middle and top.
  ticks?: readonly number[]
  // Short text for the scale and for the values above the highest and last bar.
  formatTick?: (value: number) => string
  // Tooltip text for a hovered bar.
  formatValue?: (value: number, index: number) => string
  className?: string
}
