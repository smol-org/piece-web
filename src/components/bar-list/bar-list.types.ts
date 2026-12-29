import type { Key, ReactNode } from 'react'
import type { Color } from '@/types/shared'

export interface BarListItem {
  key: Key
  label: ReactNode
  value: number
}

export interface BarListProps {
  // Shown largest first in the order given, sort before passing them in.
  items: readonly BarListItem[]
  'aria-label': string
  color?: Color
  // Fixed end of the scale. Defaults to the largest value.
  max?: number
  formatValue?: (value: number) => string
  className?: string
}
