import type { AriaNumberFieldProps } from 'react-aria'
import type { ReactNode } from 'react'

// flat-strong is for a field on a card, modal or drawer, where flat is hard to see.
export type NumberInputVariant = 'flat' | 'flat-strong' | 'faded' | 'outline'

export interface NumberInputProps extends AriaNumberFieldProps {
  variant?: NumberInputVariant
  size?: 'sm' | 'md' | 'lg'
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  fullWidth?: boolean
  className?: string
}
