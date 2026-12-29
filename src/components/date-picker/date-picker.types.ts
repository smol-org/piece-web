import type { ReactNode } from 'react'
import type { AriaDatePickerProps } from 'react-aria'
import type { DateValue } from '@internationalized/date'
import type { Radius } from '@/types/shared'

// flat-strong is for a field on a card, modal or drawer, where flat is hard to see.
export type DatePickerVariant = 'flat' | 'flat-strong' | 'faded' | 'outline'

export interface DatePickerProps<T extends DateValue> extends AriaDatePickerProps<T> {
  variant?: DatePickerVariant
  size?: 'sm' | 'md' | 'lg'
  radius?: Radius
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  fullWidth?: boolean
  className?: string
}
