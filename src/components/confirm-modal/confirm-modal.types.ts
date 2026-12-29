import type { ReactNode } from 'react'
import type { ModalSize } from '@/components/modal'

export interface ConfirmModalProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: ReactNode
  children?: ReactNode
  confirmLabel: string
  cancelLabel?: string
  // Return a promise to keep the dialog open until it's done. It closes once that resolves, and
  // stays open with the error's message when it rejects.
  onConfirm: () => unknown
  isDanger?: boolean
  // For a dialog that wants something first, like typing a name.
  isConfirmDisabled?: boolean
  // Another way to go on, next to the main one.
  extraAction?: ReactNode
  size?: ModalSize
  className?: string
}
