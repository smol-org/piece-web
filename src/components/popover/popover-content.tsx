import { useEffect, useRef } from 'react'
import { DismissButton, FocusScope, mergeProps, Overlay, usePopover as useAriaPopover } from 'react-aria'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { usePopoverContext } from './popover-context'
import { popover } from './popover.styles'
import type { PopoverContentProps } from './popover.types'

export function PopoverContent(props: PopoverContentProps) {
  const { state } = usePopoverContext()
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  return isMounted ? <PopoverSurface {...props} isExiting={isExiting} /> : null
}

function PopoverSurface(props: PopoverContentProps & { isExiting: boolean }) {
  const { children, placement = 'bottom', offset = 8, isExiting, className, 'aria-label': ariaLabel } = props
  const { state, triggerRef, dialogProps } = usePopoverContext()

  const popoverRef = useRef<HTMLDivElement>(null)
  const { popoverProps, placement: actualPlacement } = useAriaPopover({ triggerRef, popoverRef, placement, offset }, state)

  // FocusScope's autoFocus only moves focus if the content has a tabbable
  // child. Popovers are often just static text, so focus the container
  // itself as a fallback, otherwise Escape has nothing to bubble through.
  useEffect(() => {
    if (state.isOpen && !popoverRef.current?.contains(document.activeElement)) {
      popoverRef.current?.focus()
    }
  }, [state.isOpen])

  return (
    <Overlay>
      <FocusScope restoreFocus autoFocus>
        <div
          {...mergeProps(popoverProps, dialogProps)}
          {...(ariaLabel ? { 'aria-label': ariaLabel, 'aria-labelledby': undefined } : null)}
          ref={popoverRef}
          tabIndex={-1}
          className={cn(popover(), className)}
          data-placement={actualPlacement}
          data-exiting={isExiting}
        >
          <DismissButton onDismiss={state.close} />
          {children}
          <DismissButton onDismiss={state.close} />
        </div>
      </FocusScope>
    </Overlay>
  )
}
