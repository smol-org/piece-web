import type { ReactNode } from 'react'
import type { AriaButtonProps } from 'react-aria'
import type { Color } from '@/types/shared'

export type ChipVariant = 'solid' | 'faded' | 'outline' | 'light'

interface ChipSharedProps {
  variant?: ChipVariant
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  // A status dot in the chip's own color.
  hasDot?: boolean
  // Fades the dot in and out, for something on its way like starting or connecting. Shows the dot by itself.
  isPulsing?: boolean
  startContent?: ReactNode
  endContent?: ReactNode
  onClose?: () => void
  // For the close button, like an aria-label that says what it removes.
  closeButtonProps?: Pick<AriaButtonProps, 'aria-label' | 'excludeFromTabOrder' | 'preventFocusOnPress'>
  className?: string
}

// Icon-only chips (e.g. startContent only, no visible text) need an aria-label
// since the chip itself isn't interactive and has no other accessible name source.
export type ChipProps = ChipSharedProps &
  (
    | { isIconOnly?: false; children: ReactNode; 'aria-label'?: string }
    | { isIconOnly: true; children: ReactNode; 'aria-label': string }
  )
