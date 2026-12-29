import type { AriaCheckboxProps } from 'react-aria'
import type { ReactNode } from 'react'
import type { Color } from '@/types/shared'

export interface CheckboxProps extends AriaCheckboxProps {
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  // A second line under the label.
  description?: ReactNode
  // 'start' puts the label in front and spreads the two over the whole width, for a settings row.
  labelPlacement?: 'start' | 'end'
  className?: string
}
