import { useId, useLayoutEffect, useRef, useState } from 'react'
import {
  DismissButton,
  FocusScope,
  mergeProps,
  Overlay,
  useButton,
  useDialog,
  useFocusRing,
  useHover,
  useModalOverlay,
} from 'react-aria'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { Icon } from '@/components/icon'
import { CloseIcon } from '@/icons'
import { DialogContext, useDialogContext } from './dialog-context'
import { dialog } from './dialog.styles'
import type { DialogFooterProps, DialogHeaderProps, DialogPartProps, DialogShellProps } from './dialog.types'

// The modal overlay Modal and Drawer are built on. Mount it only while the
// dialog is open or exiting: useDialog finds the title slot once, on mount,
// so a shell mounted closed would never get aria-labelledby.
export function DialogShell(props: DialogShellProps) {
  const {
    state,
    isExiting,
    isDismissable = true,
    isKeyboardDismissDisabled,
    hideCloseButton,
    backdropClassName,
    className,
    children,
  } = props

  const ref = useRef<HTMLDivElement>(null)
  const descriptionId = useId()
  const [hasDescription, setHasDescription] = useState(false)
  const { modalProps, underlayProps } = useModalOverlay({ isDismissable, isKeyboardDismissDisabled }, state, ref)
  const { dialogProps, titleProps } = useDialog(
    {
      role: props.role,
      'aria-label': props['aria-label'],
      'aria-describedby': props['aria-describedby'] ?? (hasDescription ? descriptionId : undefined),
    },
    ref,
  )

  const styles = dialog()

  return (
    <Overlay>
      <div {...underlayProps} className={cn(styles.backdrop(), backdropClassName)} data-exiting={isExiting}>
        <FocusScope contain={!isExiting} restoreFocus autoFocus>
          <div
            {...mergeProps(modalProps, dialogProps)}
            ref={ref}
            className={cn(styles.base(), className)}
            data-exiting={isExiting}
          >
            {!hideCloseButton ? <CloseButton onPress={state.close} className={styles.closeButton()} /> : null}
            <DialogContext.Provider value={{ titleProps, descriptionId, setHasDescription, close: state.close }}>
              {children}
            </DialogContext.Provider>
            <DismissButton onDismiss={state.close} />
          </div>
        </FocusScope>
      </div>
    </Overlay>
  )
}

function CloseButton({ onPress, className }: { onPress: () => void; className: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps } = useButton({ onPress, onPressStart, 'aria-label': 'Close' }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-pop={pop}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={CloseIcon} />
    </button>
  )
}

export function DialogHeader({ children, description, className }: DialogHeaderProps) {
  const { titleProps, descriptionId, setHasDescription } = useDialogContext()
  const styles = dialog()
  const hasDescription = Boolean(description)

  useLayoutEffect(() => {
    setHasDescription(hasDescription)
    return () => setHasDescription(false)
  }, [hasDescription, setHasDescription])

  return (
    <div className={cn(styles.header(), className)}>
      <h2 {...titleProps}>{children}</h2>
      {description ? (
        <p id={descriptionId} className={styles.description()}>
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function DialogBody({ children, className }: DialogPartProps) {
  return <div className={cn(dialog().body(), className)}>{children}</div>
}

export function DialogFooter({ children, errorMessage, className }: DialogFooterProps) {
  const styles = dialog()
  return (
    <>
      {errorMessage ? (
        <p role="alert" className={styles.errorMessage()}>
          {errorMessage}
        </p>
      ) : null}
      <div className={cn(styles.footer(), className)}>{children}</div>
    </>
  )
}
