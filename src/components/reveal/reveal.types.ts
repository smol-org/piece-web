import type { ReactNode } from 'react'

export interface RevealProps {
  children?: ReactNode
  // Plays each time this turns true. While false it stays at rest, hiding it is up to the panel.
  isShown?: boolean
  index?: number
  distance?: number
  step?: number
  isHorizontal?: boolean
  className?: string
}

export interface RevealTextProps {
  text: string
  // Plays each time this turns true, and whenever `text` changes.
  isShown?: boolean
  index?: number
  distance?: number
  step?: number
  className?: string
}
