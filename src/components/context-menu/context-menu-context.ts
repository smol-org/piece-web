import { createContext, useContext } from 'react'

interface ContextMenuContextValue {
  isOpen: boolean
  open: (trigger: Element, rect: DOMRect, focusStrategy: 'first' | null) => void
}

export const ContextMenuContext = createContext<ContextMenuContextValue | null>(null)

export function useContextMenuContext() {
  const context = useContext(ContextMenuContext)

  if (!context) {
    throw new Error('ContextMenuTrigger must be rendered inside a ContextMenu')
  }

  return context
}
