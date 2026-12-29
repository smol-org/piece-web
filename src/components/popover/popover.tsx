import { useRef } from 'react'
import { useId, useOverlayTrigger } from 'react-aria'
import { useOverlayTriggerState } from 'react-stately'
import { PopoverContext } from './popover-context'
import type { PopoverProps } from './popover.types'

export function Popover(props: PopoverProps) {
  const { children, isOpen, defaultOpen, onOpenChange } = props

  const state = useOverlayTriggerState({ isOpen, defaultOpen, onOpenChange })
  const triggerRef = useRef<HTMLElement>(null)

  const triggerId = useId()
  const { triggerProps, overlayProps } = useOverlayTrigger({ type: 'dialog' }, state, triggerRef)

  return (
    <PopoverContext.Provider
      value={{
        state,
        triggerRef,
        triggerProps: { ...triggerProps, id: triggerId },
        dialogProps: { ...overlayProps, role: 'dialog', 'aria-labelledby': triggerId },
      }}
    >
      {children}
    </PopoverContext.Provider>
  )
}
