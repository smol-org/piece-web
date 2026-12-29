import type { ReactNode } from 'react'
import type { Color } from '@/types/shared'

export type SnippetVariant = 'flat' | 'outline'

export interface SnippetProps {
  // The exact text that gets copied.
  children: string
  // Shown before the text but not copied, e.g. "$".
  symbol?: ReactNode
  variant?: SnippetVariant
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  // Show dots instead of the text until the eye button is pressed. For
  // secrets like generated passwords.
  isMasked?: boolean
  hideCopyButton?: boolean
  onCopy?: (text: string) => void
  className?: string
}
