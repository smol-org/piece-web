import { useState } from 'react'
import { Button } from '@/components/button'
import { ConfirmModal } from '@/components/confirm-modal'
import { boolProp, defineDemo, textProp } from '../lib/demo'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const confirmModalDemo = defineDemo({
  component: 'ConfirmModal',
  description: 'Asks before doing something that is hard to undo. Give onConfirm a promise and it stays open until that is done, or shows why it failed.',
  hook: 'useModalOverlay',
  accessibility: "It's an alertdialog, so a screen reader reads the question when it opens. It can't be closed while onConfirm runs.",
  props: {
    title: textProp('', { initial: 'Delete survival?', type: 'ReactNode' }),
    confirmLabel: textProp('', { initial: 'Delete' }),
    cancelLabel: textProp('Cancel'),
    isDanger: boolProp(false, { initial: true }),
    isConfirmDisabled: boolProp(),
    fails: boolProp(false, { demoOnly: true, label: 'Fails' }),
  },
  examples: [],
  code: (values) =>
    `<ConfirmModal\n  isOpen={isOpen}\n  onOpenChange={setIsOpen}\n  title="${values.title}"\n  confirmLabel="${values.confirmLabel}"${values.cancelLabel !== 'Cancel' ? `\n  cancelLabel="${values.cancelLabel}"` : ''}${values.isDanger ? '\n  isDanger' : ''}${values.isConfirmDisabled ? '\n  isConfirmDisabled' : ''}\n  onConfirm={() => deleteServer(id)}\n>\n  The world and its backups go with it.\n</ConfirmModal>`,
  Preview: function ConfirmModalPreview({ values }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Delete server</Button>
        <ConfirmModal
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          title={values.title}
          confirmLabel={values.confirmLabel}
          cancelLabel={values.cancelLabel}
          isDanger={values.isDanger}
          isConfirmDisabled={values.isConfirmDisabled}
          onConfirm={async () => {
            await wait(1200)
            if (values.fails) throw new Error('The server is still running. Stop it first.')
          }}
        >
          The world and its backups go with it.
        </ConfirmModal>
      </>
    )
  },
})
