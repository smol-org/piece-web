import type { Placement } from 'react-aria'
import type { ReactNode } from 'react'

export interface TooltipProps {
  children: ReactNode
  content: ReactNode
  placement?: Placement
  delay?: number
  closeDelay?: number
  isDisabled?: boolean
  className?: string
}
