import type { ReactNode } from 'react'

interface SplitPaneSharedProps {
  first: ReactNode
  second: ReactNode
  // Names the divider for screen readers, e.g. "Resize the file list".
  'aria-label': string
  // Horizontal puts the panes side by side, vertical stacks them.
  orientation?: 'horizontal' | 'vertical'
  // The smallest each pane can be dragged to, in pixels.
  minFirst?: number
  minSecond?: number
  className?: string
}

// A share grows both panes with the container. A size in pixels stays as it is and the other
// pane takes the rest, for side panels.
export type SplitPaneProps = SplitPaneSharedProps &
  (
    | { defaultSplit?: number; firstSize?: undefined; secondSize?: undefined }
    | { firstSize: number; defaultSplit?: undefined; secondSize?: undefined }
    | { secondSize: number; defaultSplit?: undefined; firstSize?: undefined }
  )
