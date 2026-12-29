import type { ReactNode } from 'react'
import type { OverlayTriggerState } from 'react-stately'

export interface DialogShellProps {
  state: OverlayTriggerState
  isExiting: boolean
  isDismissable?: boolean
  isKeyboardDismissDisabled?: boolean
  hideCloseButton?: boolean
  role?: 'dialog' | 'alertdialog'
  'aria-label'?: string
  'aria-describedby'?: string
  backdropClassName: string
  className: string
  children: ReactNode
}

export interface DialogPartProps {
  children: ReactNode
  className?: string
}

export interface DialogHeaderProps extends DialogPartProps {
  // A line under the title. The dialog is described by it.
  description?: ReactNode
}

export interface DialogFooterProps extends DialogPartProps {
  // What went wrong with the whole form, above the buttons where scrolling can't hide it.
  errorMessage?: ReactNode
}
