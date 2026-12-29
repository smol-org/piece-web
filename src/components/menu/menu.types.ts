import type { ReactNode } from 'react'
import type { AriaMenuProps, Placement } from 'react-aria'
import type { ItemProps } from 'react-stately'
import type { IconLike } from '@/components/icon'

export interface MenuProps<T extends object> extends AriaMenuProps<T> {
  placement?: Placement
  offset?: number
  className?: string
}

export interface MenuItemProps extends Omit<ItemProps<object>, 'title' | 'children' | 'childItems' | 'hasChildItems'> {
  // The label, or the submenu's items when `title` is set.
  children?: ReactNode
  // Makes the item open a submenu, with this as its label.
  title?: ReactNode
  icon?: IconLike
  // Shown as keycaps in Kbd's spelling, like "secondary-s". Only a hint, it doesn't bind the key.
  shortcut?: string
  isDanger?: boolean
  isDisabled?: boolean
}
