import type { Key, Orientation } from 'react-aria'
import type { ReactNode } from 'react'

export type TabsVariant = 'solid' | 'underline'

interface TabItemShared {
  key: Key
  content: ReactNode
  isDisabled?: boolean
}

// Icon-only tabs (title is just an icon, no text) have no accessible name to
// derive from their rendered content, so aria-label becomes mandatory instead.
export type TabItem = TabItemShared &
  ({ title: ReactNode; isIconOnly?: false } | { title: ReactNode; isIconOnly: true; 'aria-label': string })

export interface TabsProps {
  items: TabItem[]
  variant?: TabsVariant
  size?: 'sm' | 'md' | 'lg'
  orientation?: Orientation
  selectedKey?: Key
  defaultSelectedKey?: Key
  onSelectionChange?: (key: Key) => void
  // Puts a close mark on every tab, and the Delete key and a middle click close one too. Take the
  // item out of `items` in here. When it was the selected one, the tab next to it gets selected.
  onClose?: (key: Key) => void
  isDisabled?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
  className?: string
}
