import type { ImgHTMLAttributes } from 'react'
import type { IconLike } from '@/components/icon'
import type { Color, Radius, Size } from '@/types/shared'

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'size' | 'color'> {
  name?: string
  icon?: IconLike
  size?: Size
  radius?: Radius
  color?: Color
  isBordered?: boolean
  className?: string
}
