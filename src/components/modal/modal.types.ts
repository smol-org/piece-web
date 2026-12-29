import type { ReactNode } from 'react'
import type { DialogFooterProps, DialogHeaderProps, DialogPartProps } from '@/components/dialog'

// 2xl is wide enough for a log or a table.
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'

export interface ModalProps {
  children: ReactNode
  isOpen?: boolean
  defaultOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  size?: ModalSize
  isDismissable?: boolean
  isKeyboardDismissDisabled?: boolean
  hideCloseButton?: boolean
  // 'alertdialog' is for one that interrupts to ask something. Point aria-describedby at the question.
  role?: 'dialog' | 'alertdialog'
  'aria-describedby'?: string
  // Names the dialog when there's no ModalHeader, like one that only holds a picture.
  'aria-label'?: string
  className?: string
}

export type ModalHeaderProps = DialogHeaderProps
export type ModalBodyProps = DialogPartProps
export type ModalFooterProps = DialogFooterProps
