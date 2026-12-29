import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

interface ToggleGroupItemShared<T extends string> {
  key: T
  isDisabled?: boolean
}

// An icon-only item shows its aria-label as a tooltip.
export type ToggleGroupItem<T extends string = string> = ToggleGroupItemShared<T> &
  (
    | { isIconOnly?: false; title: ReactNode; icon?: IconLike; 'aria-label'?: string }
    | { isIconOnly: true; icon: IconLike; 'aria-label': string }
  )

interface ToggleGroupSharedProps<T extends string> {
  items: readonly ToggleGroupItem<T>[]
  // With 'single', pressing one releases the others, and pressing it again releases it too.
  selectionMode?: 'single' | 'multiple'
  selectedKeys?: Iterable<T>
  defaultSelectedKeys?: Iterable<T>
  onSelectionChange?: (keys: Set<T>) => void
  size?: 'sm' | 'md' | 'lg'
  isDisabled?: boolean
  className?: string
}

export type ToggleGroupProps<T extends string = string> = ToggleGroupSharedProps<T> &
  ({ 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string })
