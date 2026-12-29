import type { ReactElement, ReactNode } from 'react'
import type { AvatarProps } from '@/components/avatar'

export interface AvatarGroupProps {
  children: ReactNode
  max?: number
  size?: AvatarProps['size']
  className?: string
  renderCount?: (count: number) => ReactElement
}
