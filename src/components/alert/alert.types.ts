import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'
import type { Color } from '@/types/shared'

export type AlertVariant = 'solid' | 'faded' | 'outline'

export interface AlertProps {
  title: ReactNode
  description?: ReactNode
  variant?: AlertVariant
  color?: Color
  // Replaces the one that comes with the color. Null leaves it out.
  icon?: IconLike
  endContent?: ReactNode
  onClose?: () => void
  // Only for alerts that appear after the page loads: 'alert' interrupts, 'status' waits its turn.
  role?: 'alert' | 'status'
  className?: string
}
