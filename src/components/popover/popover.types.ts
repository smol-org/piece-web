import type { Placement } from 'react-aria'
import type { ReactElement, ReactNode } from 'react'

export interface PopoverProps {
  children: ReactNode
  isOpen?: boolean
  defaultOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
}

export interface PopoverTriggerProps {
  children: ReactElement<Record<string, unknown>>
}

export interface PopoverContentProps {
  children: ReactNode
  placement?: Placement
  offset?: number
  /** Names the panel for screen readers. Without it the trigger's label is used. */
  'aria-label'?: string
  className?: string
}
