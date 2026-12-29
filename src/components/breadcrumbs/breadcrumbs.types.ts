import type { Key } from 'react-aria'
import type { ReactNode } from 'react'

interface BreadcrumbItemShared {
  key: Key
  href?: string
}

// Icon-only crumbs (e.g. a home icon with no text) have no accessible name to
// derive from their rendered content, so aria-label becomes mandatory instead.
export type BreadcrumbItemData = BreadcrumbItemShared &
  ({ title: ReactNode; isIconOnly?: false } | { title: ReactNode; isIconOnly: true; 'aria-label': string })

export interface BreadcrumbsProps {
  items: BreadcrumbItemData[]
  onAction?: (key: Key) => void
  // With more crumbs than this, the ones after the first move into a menu. At least 2.
  maxItems?: number
  className?: string
}
