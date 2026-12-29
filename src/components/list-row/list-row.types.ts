import type { ReactNode } from 'react'
import type { IconLike } from '@/components/icon'

export interface ListRowProps {
  title: ReactNode
  // A smaller second line.
  description?: ReactNode
  // Drawn on a small tile in front.
  icon?: IconLike
  // In front as it is, for an Avatar or a picture.
  startContent?: ReactNode
  // At the far end, like a Chip, a time or a Button. Buttons in here still work when the row itself is pressable.
  endContent?: ReactNode
  // Makes the whole row pressable.
  onPress?: () => void
  isSelected?: boolean
  className?: string
}
