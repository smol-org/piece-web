import type { AriaProgressBarProps } from 'react-aria'
import type { Color } from '@/types/shared'

export interface ProgressProps extends AriaProgressBarProps {
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  showValueLabel?: boolean
  className?: string
}

export interface CircularProgressProps extends AriaProgressBarProps {
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  showValueLabel?: boolean
  className?: string
}
