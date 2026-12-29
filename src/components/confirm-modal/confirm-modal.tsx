import { memo, useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/button'
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/modal'
import type { ConfirmModalProps } from './confirm-modal.types'

export function ConfirmModal(props: ConfirmModalProps) {
  const { isOpen, onOpenChange, onConfirm, size = 'sm', className, ...contentProps } = props
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messageId = useId()
  // Tells a confirm that is still running apart from one started after the dialog was reopened.
  const run = useRef(0)

  const [wasOpen, setWasOpen] = useState(isOpen)
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen)
    if (isOpen) {
      setIsPending(false)
      setError(null)
    }
  }
  useEffect(() => {
    if (!isOpen) run.current += 1
  }, [isOpen])

  const confirm = async () => {
    const current = ++run.current
    setIsPending(true)
    setError(null)
    try {
      await onConfirm()
      if (current === run.current) onOpenChange(false)
    } catch (caught) {
      if (current === run.current) setError(caught instanceof Error && caught.message ? caught.message : 'Something went wrong')
    } finally {
      if (current === run.current) setIsPending(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!isPending) onOpenChange(open)
      }}
      hideCloseButton={isPending}
      role="alertdialog"
      aria-describedby={messageId}
      size={size}
      className={className}
    >
      <ConfirmContent
        {...contentProps}
        isOpen={isOpen}
        isPending={isPending}
        error={error}
        messageId={messageId}
        onCancel={() => onOpenChange(false)}
        onConfirm={() => void confirm()}
      />
    </Modal>
  )
}

interface ConfirmContentProps extends Omit<ConfirmModalProps, 'onOpenChange' | 'onConfirm' | 'size' | 'className'> {
  isPending: boolean
  error: string | null
  messageId: string
  onCancel: () => void
  onConfirm: () => void
}

// What it's about is often gone the moment it closes, like the user being deleted. Not rendering
// while closed keeps the words in place until the dialog has faded out.
const ConfirmContent = memo(
  function ConfirmContent(props: ConfirmContentProps) {
    const { title, children, confirmLabel, cancelLabel = 'Cancel', isDanger, isConfirmDisabled, extraAction, isPending, error } = props

    return (
      <>
        <ModalHeader>{title}</ModalHeader>
        <ModalBody>
          <div id={props.messageId}>{children}</div>
        </ModalBody>
        <ModalFooter errorMessage={error}>
          <Button variant="faded" isDisabled={isPending} onPress={props.onCancel}>
            {cancelLabel}
          </Button>
          {extraAction}
          <Button
            color={isDanger ? 'danger' : 'primary'}
            isDisabled={isConfirmDisabled}
            isLoading={isPending}
            onPress={props.onConfirm}
          >
            {confirmLabel}
          </Button>
        </ModalFooter>
      </>
    )
  },
  (_, next) => !next.isOpen,
)
