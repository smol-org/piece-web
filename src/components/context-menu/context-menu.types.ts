import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

export interface ContextMenuProps {
  children: ReactNode
}

export interface ContextMenuTriggerProps {
  // One DOM element, or a component that passes onContextMenu on to its element.
  children: ReactElement<HTMLAttributes<HTMLElement>>
}
