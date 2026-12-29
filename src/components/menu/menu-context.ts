import { createContext, useContext } from 'react'
import type { RefObject } from 'react'
import type { AriaMenuOptions } from 'react-aria'
import type { RootMenuTriggerState } from 'react-stately'

export interface MenuAnchor {
  // A new key per opening, so a right click somewhere else opens a fresh menu there.
  key: number
  rect: DOMRect
}

interface MenuContextValue {
  state: RootMenuTriggerState
  triggerRef: RefObject<Element | null>
  menuProps: AriaMenuOptions<unknown>
  // Opens at this spot instead of beside the trigger.
  anchor?: MenuAnchor
}

export const MenuContext = createContext<MenuContextValue | null>(null)

export function useMenuContext() {
  const context = useContext(MenuContext)

  if (!context) {
    throw new Error('DropdownMenu must be rendered inside a Dropdown or a ContextMenu')
  }

  return context
}
