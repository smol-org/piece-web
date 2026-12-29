import type { AriaTextFieldProps } from 'react-aria'
import type { ReactNode } from 'react'
import type { Radius } from '@/types/shared'

// flat-strong is for a field on a card, modal or drawer, where flat is hard to see.
export type InputVariant = 'flat' | 'flat-strong' | 'faded' | 'outline' | 'underline'

export interface InputProps extends Omit<AriaTextFieldProps, 'children'> {
  variant?: InputVariant
  size?: 'sm' | 'md' | 'lg'
  radius?: Radius
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  startContent?: ReactNode
  endContent?: ReactNode
  isClearable?: boolean
  // Characters used, out of maxLength when it's set.
  showCounter?: boolean
  fullWidth?: boolean
  className?: string
}
