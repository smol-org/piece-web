import type { AriaButtonProps } from 'react-aria'
import type { ReactNode } from 'react'
import type { SpinnerVariant } from '@/components/spinner'
import type { Color, Radius, Size } from '@/types/shared'

export type ButtonVariant = 'solid' | 'faded' | 'outline' | 'light'

export type ButtonLoadingPlacement = 'start' | 'end'

interface ButtonSharedProps {
  variant?: ButtonVariant
  color?: Color
  size?: Size
  radius?: Radius
  fullWidth?: boolean
  isDisabled?: boolean
  isLoading?: boolean
  loadingPlacement?: ButtonLoadingPlacement
  spinnerVariant?: SpinnerVariant
  startContent?: ReactNode
  endContent?: ReactNode
  href?: string
  className?: string
}

// Icon-only buttons drop their visible label, so an aria-label becomes
// mandatory instead of optional. Regular buttons need children instead.
export type ButtonProps = ButtonSharedProps &
  Omit<AriaButtonProps<'button'>, 'children' | 'href' | 'isDisabled'> &
  (
    | { isIconOnly?: false; children: ReactNode; 'aria-label'?: string }
    | { isIconOnly: true; children: ReactNode; 'aria-label': string }
  )
