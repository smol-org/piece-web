import type { AriaRadioGroupProps, AriaRadioProps, Orientation } from 'react-aria'
import type { ReactNode } from 'react'
import type { RadioGroupState } from 'react-stately'
import type { Color } from '@/types/shared'

export interface RadioGroupProps extends AriaRadioGroupProps {
  children: ReactNode
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  description?: ReactNode
  errorMessage?: ReactNode
  className?: string
}

export interface RadioProps extends AriaRadioProps {
  className?: string
}

export interface RadioContextValue {
  state: RadioGroupState
  color: Color
  size: 'sm' | 'md' | 'lg'
}

export type { Orientation }
