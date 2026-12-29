import { useRef } from 'react'
import { useMenuTrigger } from 'react-aria'
import { useMenuTriggerState } from 'react-stately'
import { MenuContext } from '@/components/menu'
import { DropdownContext } from './dropdown-context'
import type { DropdownProps } from './dropdown.types'

export function Dropdown(props: DropdownProps) {
  const { children, isOpen, defaultOpen, onOpenChange, isDisabled, trigger } = props

  const state = useMenuTriggerState({ isOpen, defaultOpen, onOpenChange, trigger })
  const triggerRef = useRef<HTMLElement>(null)

  const { menuTriggerProps, menuProps } = useMenuTrigger({ isDisabled, trigger }, state, triggerRef)

  return (
    <DropdownContext.Provider value={{ triggerRef, menuTriggerProps }}>
      <MenuContext.Provider value={{ state, triggerRef, menuProps }}>{children}</MenuContext.Provider>
    </DropdownContext.Provider>
  )
}
