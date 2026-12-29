import type { ReactNode } from 'react'
import type { Key } from 'react-stately'
import type { IconLike } from '@/components/icon'

export interface TreeItem {
  key: Key
  title: string
  icon?: IconLike
  // An empty list is a folder with nothing in it.
  children?: TreeItem[]
  // It can open, but its children aren't there yet. Fetch them when its key turns up in
  // onExpandedChange, then pass them in `children`.
  hasChildren?: boolean
  // Shows that the children are on their way, until there are any.
  isLoading?: boolean
  // Shown under the open item when its children couldn't be loaded.
  error?: string
  isDisabled?: boolean
}

export interface TreeProps {
  items: TreeItem[]
  // An app that only wants files selected leaves this as it was when a folder is pressed.
  selectedKey?: Key | null
  defaultSelectedKey?: Key
  // Called for every press, also on the item that's already selected.
  onSelectionChange?: (key: Key) => void
  expandedKeys?: Iterable<Key>
  defaultExpandedKeys?: Iterable<Key>
  onExpandedChange?: (keys: Set<Key>) => void
  // Under an open item with an empty list of children.
  emptyContent?: ReactNode
  'aria-label': string
  className?: string
}
