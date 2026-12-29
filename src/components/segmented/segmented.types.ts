import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

interface SegmentedItemShared<T extends string> {
  key: T
  isDisabled?: boolean
}

// An icon-only item shows its aria-label as a tooltip.
export type SegmentedItem<T extends string = string> = SegmentedItemShared<T> &
  (
    | { isIconOnly?: false; title: ReactNode; icon?: IconLike; 'aria-label'?: string }
    | { isIconOnly: true; icon: IconLike; 'aria-label': string }
  )

interface SegmentedSharedProps<T extends string> {
  items: readonly SegmentedItem<T>[]
  // The key of the picked item.
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  isDisabled?: boolean
  className?: string
}

export type SegmentedProps<T extends string = string> = SegmentedSharedProps<T> &
  ({ 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string })
