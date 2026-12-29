import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

export type StatCardTrend = 'up' | 'down' | 'neutral'

export interface StatCardProps {
  // Sentence case, no trailing colon.
  label: ReactNode
  value: ReactNode
  // Secondary line under the value, e.g. "of 32 GB".
  description?: ReactNode
  icon?: IconLike
  // Signed change against a named period, e.g. "+12% vs last week".
  delta?: ReactNode
  trend?: StatCardTrend
  // Whether going up is good news. Decides the delta's colour together with trend.
  upIsGood?: boolean
  // Usually a Sparkline or a Progress meter.
  chart?: ReactNode
  className?: string
}
