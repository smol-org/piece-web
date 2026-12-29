import type { ReactNode } from 'react'
import type { AriaLinkOptions } from 'react-aria'
import type { IconLike } from '@/components/icon'

export interface SidebarProps {
  children: ReactNode
  // Names the navigation landmark, e.g. "Main".
  'aria-label': string
  header?: ReactNode
  footer?: ReactNode
  // Narrows it to a rail of icons with the labels in tooltips. Every item needs an icon then.
  isCollapsed?: boolean
  className?: string
}

export interface SidebarSectionProps {
  children: ReactNode
  title?: ReactNode
  className?: string
}

// Items folded under a title. On a collapsed sidebar they open in a popover.
export interface SidebarGroupProps {
  children: ReactNode
  title: ReactNode
  icon?: IconLike
  // The current page is one of its items. Marks the title while they're out of sight.
  isActive?: boolean
  isExpanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (isExpanded: boolean) => void
  className?: string
}

interface SidebarItemShared extends Omit<AriaLinkOptions, 'elementType'> {
  href: string
  icon?: IconLike
  isActive?: boolean
  // Right aligned, e.g. a count or a status dot.
  endContent?: ReactNode
  className?: string
}

// An item with only an icon (e.g. a collapsed rail) has no text to name it.
export type SidebarItemProps = SidebarItemShared &
  (
    | { isIconOnly?: false; children: ReactNode; 'aria-label'?: string }
    | { isIconOnly: true; children?: never; 'aria-label': string }
  )
