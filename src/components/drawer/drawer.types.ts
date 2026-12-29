import type { ReactNode } from 'react'
import type { DialogFooterProps, DialogHeaderProps, DialogPartProps } from '@/components/dialog'

export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom'
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface DrawerProps {
  children: ReactNode
  isOpen?: boolean
  defaultOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  placement?: DrawerPlacement
  size?: DrawerSize
  isDismissable?: boolean
  isKeyboardDismissDisabled?: boolean
  hideCloseButton?: boolean
  // Names the dialog when there's no DrawerHeader, e.g. a navigation menu.
  'aria-label'?: string
  className?: string
}

export type DrawerHeaderProps = DialogHeaderProps
export type DrawerBodyProps = DialogPartProps
export type DrawerFooterProps = DialogFooterProps
