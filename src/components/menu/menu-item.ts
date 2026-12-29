import type { JSX } from 'react'
import { Item, Section } from 'react-stately'
import type { MenuItemProps } from './menu.types'

// react-stately only reads the props of these two, Menu draws them.
export const MenuItem = Item as (props: MenuItemProps) => JSX.Element
export const MenuSection = Section
