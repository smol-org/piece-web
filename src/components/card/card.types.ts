import type { PressEvents } from 'react-aria'
import type { ReactNode } from 'react'

export type CardShadow = 'none' | 'sm' | 'md' | 'lg'

export interface CardProps extends PressEvents {
  children: ReactNode
  shadow?: CardShadow
  isPressable?: boolean
  isDisabled?: boolean
  className?: string
}

export interface CardHeaderProps {
  children: ReactNode
  className?: string
}

export interface CardBodyProps {
  children: ReactNode
  className?: string
}

export interface CardFooterProps {
  children: ReactNode
  className?: string
}
