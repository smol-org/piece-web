import { useOverlayTriggerState } from 'react-stately'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { DialogShell } from '@/components/dialog'
import { modal } from './modal.styles'
import type { ModalProps } from './modal.types'

export function Modal(props: ModalProps) {
  const { children, isOpen, defaultOpen, onOpenChange, size, className, ...shellProps } = props
  const state = useOverlayTriggerState({ isOpen, defaultOpen, onOpenChange })
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.surface)

  if (!isMounted) {
    return null
  }

  const styles = modal({ size })

  return (
    <DialogShell
      {...shellProps}
      state={state}
      isExiting={isExiting}
      backdropClassName={styles.backdrop()}
      className={cn(styles.base(), className)}
    >
      {children}
    </DialogShell>
  )
}
