import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

export interface EmptyStateProps {
  title: ReactNode
  description?: ReactNode
  icon?: IconLike
  // Usually one or two Buttons.
  actions?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}
