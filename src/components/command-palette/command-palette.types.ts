import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

export interface Command {
  key: string
  title: string
  // Commands with the same group show together under it, in the order they're given.
  group?: string
  icon?: IconLike
  // Shown as keycaps in Kbd's spelling, like "secondary-s". Only a hint, it doesn't bind the key.
  shortcut?: string
  // Extra words the search matches, like "preferences" for Settings.
  keywords?: string
  onAction: () => void
}

export interface CommandPaletteProps {
  commands: Command[]
  // Controlled like Modal. The app binds the key that opens it.
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  // Keys of commands to list first under Recent while the search is empty, most recent first.
  recent?: string[]
  placeholder?: string
  emptyContent?: ReactNode
  'aria-label'?: string
  className?: string
}
