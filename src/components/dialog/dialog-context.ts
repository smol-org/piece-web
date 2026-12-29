import { createContext, useContext } from 'react'
import type { HTMLAttributes } from 'react'

interface DialogContextValue {
  titleProps: HTMLAttributes<HTMLElement>
  descriptionId: string
  // A header with a description calls this, so the dialog only points at one that's there.
  setHasDescription: (hasDescription: boolean) => void
  close: () => void
}

export const DialogContext = createContext<DialogContextValue | null>(null)

export function useDialogContext() {
  const context = useContext(DialogContext)

  if (!context) {
    throw new Error('Modal and Drawer subcomponents must be rendered inside a Modal or Drawer')
  }

  return context
}
