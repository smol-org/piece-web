import type { AriaTextFieldProps } from 'react-aria'
import type { ReactNode } from 'react'
import type { Radius } from '@/types/shared'

// flat-strong is for a field on a card, modal or drawer, where flat is hard to see.
export type TextareaVariant = 'flat' | 'flat-strong' | 'faded' | 'outline'

export interface TextareaProps extends Omit<AriaTextFieldProps<HTMLTextAreaElement>, 'children'> {
  variant?: TextareaVariant
  radius?: Exclude<Radius, 'full'>
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  // Characters used, out of maxLength when it's set.
  showCounter?: boolean
  fullWidth?: boolean
  className?: string
}
