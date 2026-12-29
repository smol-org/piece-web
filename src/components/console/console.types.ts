import type { ReactNode } from 'react'

export interface ConsoleProps {
  lines: readonly string[]
  // How many lines have been dropped from the front of `lines` so far. Keeps
  // each row's identity stable when old lines are trimmed, so rows don't re-render.
  firstLineNumber?: number
  // Scrolls to this line and marks it. Counted like firstLineNumber, so it stays right when old lines are dropped.
  highlightedLine?: number
  // Accessible name for the log region, e.g. "Server console".
  'aria-label': string
  // Adds a find bar, opened with the button in the corner or Ctrl+F while the focus is in the console.
  isSearchable?: boolean
  // No command input is rendered without this.
  onCommand?: (command: string) => void
  isInputDisabled?: boolean
  inputPlaceholder?: string
  // Shown in front of the input, e.g. "/" or a small label.
  commandPrefix?: ReactNode
  // Rendered in the log area while there are no lines.
  emptyContent?: ReactNode
  className?: string
}
