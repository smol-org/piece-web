import { cloneElement } from 'react'
import { mergeProps } from 'react-aria'
import { useDropdownContext } from './dropdown-context'
import type { DropdownTriggerProps } from './dropdown.types'

export function DropdownTrigger({ children }: DropdownTriggerProps) {
  const { menuTriggerProps, triggerRef } = useDropdownContext()

  return cloneElement(children, mergeProps(children.props, menuTriggerProps, { ref: triggerRef }))
}
