import type { Key } from 'react-aria'
import type { ReactNode } from 'react'
import type { DisclosureGroupState } from 'react-stately'

export type AccordionVariant = 'light' | 'outline' | 'split'

export interface AccordionProps {
  children: ReactNode
  variant?: AccordionVariant
  allowsMultipleExpanded?: boolean
  isDisabled?: boolean
  expandedKeys?: Iterable<Key>
  defaultExpandedKeys?: Iterable<Key>
  onExpandedChange?: (keys: Set<Key>) => void
  className?: string
}

interface AccordionItemShared {
  id: Key
  subtitle?: ReactNode
  children: ReactNode
  isDisabled?: boolean
  className?: string
}

// Icon-only trigger titles have no accessible name to derive from their
// rendered content, so aria-label becomes mandatory instead.
export type AccordionItemProps = AccordionItemShared &
  ({ title: ReactNode; isIconOnly?: false } | { title: ReactNode; isIconOnly: true; 'aria-label': string })

export interface AccordionContextValue {
  state: DisclosureGroupState
  variant: AccordionVariant
}
