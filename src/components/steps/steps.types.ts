import type { ReactNode } from 'react'

export interface StepItem {
  title: ReactNode
  description?: ReactNode
}

export interface StepsProps {
  items: readonly StepItem[]
  // The step being worked on, counted from 0. Past the last one means all are done.
  current: number
  // Lets people press a done step to go back to it.
  onChange?: (index: number) => void
  'aria-label'?: string
  className?: string
}
