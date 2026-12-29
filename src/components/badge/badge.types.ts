import type { ReactNode } from 'react'
import type { Color } from '@/types/shared'

export type BadgePlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

export interface BadgeProps {
  children: ReactNode
  content?: ReactNode
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  placement?: BadgePlacement
  isDot?: boolean
  isInvisible?: boolean
  className?: string
}
