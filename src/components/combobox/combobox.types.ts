import type { AriaComboBoxProps } from 'react-aria'
import type { ReactNode } from 'react'
import type { SelectionMode } from 'react-stately/useComboBoxState'
import type { Radius } from '@/types/shared'

// flat-strong is for a field on a card, modal or drawer, where flat is hard to see.
export type ComboboxVariant = 'flat' | 'flat-strong' | 'faded' | 'outline'

// With selectionMode="multiple", value and onChange take an array of keys.
export interface ComboboxProps<T extends object, M extends SelectionMode = 'single'>
  extends Omit<AriaComboBoxProps<T, M>, 'selectedKey' | 'defaultSelectedKey' | 'onSelectionChange'> {
  variant?: ComboboxVariant
  size?: 'sm' | 'md' | 'lg'
  radius?: Radius
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  // Shown in the list when nothing matches. Defaults to "No results".
  emptyContent?: ReactNode
  // The options are on their way.
  isLoading?: boolean
  // Shown in the list when the options couldn't be loaded.
  loadError?: ReactNode
  isClearable?: boolean
  fullWidth?: boolean
  className?: string
}
