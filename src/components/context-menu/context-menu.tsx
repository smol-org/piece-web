import { useRef, useState } from 'react'
import { useMenuTriggerState } from 'react-stately'
import { MenuContext } from '@/components/menu'
import type { MenuAnchor } from '@/components/menu'
import { ContextMenuContext } from './context-menu-context'
import type { ContextMenuProps } from './context-menu.types'

export function ContextMenu({ children }: ContextMenuProps) {
  const state = useMenuTriggerState({})
  const triggerRef = useRef<Element | null>(null)
  const [anchor, setAnchor] = useState<MenuAnchor>()

  const open = (trigger: Element, rect: DOMRect, focusStrategy: 'first' | null) => {
    triggerRef.current = trigger
    setAnchor((previous) => ({ key: (previous?.key ?? 0) + 1, rect }))
    state.open(focusStrategy)
  }
  const menuProps = { autoFocus: state.focusStrategy ?? true, onClose: state.close }

  return (
    <ContextMenuContext.Provider value={{ isOpen: state.isOpen, open }}>
      <MenuContext.Provider value={{ state, triggerRef, menuProps, anchor }}>{children}</MenuContext.Provider>
    </ContextMenuContext.Provider>
  )
}
