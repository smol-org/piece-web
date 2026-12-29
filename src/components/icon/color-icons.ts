import { AlertIcon, CheckIcon, InfoIcon, WarningIcon } from '@/icons'
import type { Color } from '@/types/shared'
import type { IconData } from './icon.types'

// The icon a message gets from its color, in Alert and Toast.
export const colorIcons: Record<Color, IconData> = {
  default: InfoIcon,
  primary: InfoIcon,
  secondary: InfoIcon,
  success: CheckIcon,
  warning: WarningIcon,
  danger: AlertIcon,
}
