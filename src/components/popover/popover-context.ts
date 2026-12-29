import { createContext, useContext } from 'react'
import type { HTMLAttributes, RefObject } from 'react'
import type { AriaButtonProps } from 'react-aria'
import type { OverlayTriggerState } from 'react-stately'

interface PopoverContextValue {
  state: OverlayTriggerState
  triggerRef: RefObject<HTMLElement | null>
  triggerProps: AriaButtonProps & { id: string }
  dialogProps: HTMLAttributes<HTMLElement>
}

export const PopoverContext = createContext<PopoverContextValue | null>(null)

export function usePopoverContext() {
  const context = useContext(PopoverContext)

  if (!context) {
    throw new Error('PopoverTrigger and PopoverContent must be rendered inside a Popover')
  }

  return context
}
