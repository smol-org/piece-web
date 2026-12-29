import { useOverlayTriggerState } from 'react-stately'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { DialogShell } from '@/components/dialog'
import { drawer } from './drawer.styles'
import type { DrawerProps } from './drawer.types'

export function Drawer(props: DrawerProps) {
  const { children, isOpen, defaultOpen, onOpenChange, placement, size, className, ...shellProps } = props
  const state = useOverlayTriggerState({ isOpen, defaultOpen, onOpenChange })
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.surface)

  if (!isMounted) {
    return null
  }

  const styles = drawer({ placement, size })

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
