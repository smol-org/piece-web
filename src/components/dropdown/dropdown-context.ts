import { createContext, useContext } from 'react'
import type { RefObject } from 'react'
import type { AriaButtonProps } from 'react-aria'

interface DropdownContextValue {
  triggerRef: RefObject<HTMLElement | null>
  menuTriggerProps: AriaButtonProps
}

export const DropdownContext = createContext<DropdownContextValue | null>(null)

export function useDropdownContext() {
  const context = useContext(DropdownContext)

  if (!context) {
    throw new Error('DropdownTrigger must be rendered inside a Dropdown')
  }

  return context
}
