import { cloneElement } from 'react'
import { mergeProps } from 'react-aria'
import { usePopoverContext } from './popover-context'
import type { PopoverTriggerProps } from './popover.types'

export function PopoverTrigger({ children }: PopoverTriggerProps) {
  const { triggerRef, triggerProps } = usePopoverContext()

  return cloneElement(children, mergeProps(children.props, triggerProps, { ref: triggerRef }))
}
