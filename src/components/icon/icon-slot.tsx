import type { ReactNode } from 'react'
import { Icon } from './icon'
import type { IconData, IconLike, IconVariant } from './icon.types'

const isIconData = (icon: IconLike): icon is IconData => typeof icon === 'object' && icon !== null && 'stroke' in icon

interface IconSlotProps {
  icon: IconLike
  size?: number
  variant?: IconVariant
  className?: string
}

// What a component's `icon` prop holds. The size and the rest are for icon data, a node brings its own.
export function IconSlot({ icon, ...iconProps }: IconSlotProps): ReactNode {
  return isIconData(icon) ? <Icon {...iconProps} icon={icon} /> : icon
}
