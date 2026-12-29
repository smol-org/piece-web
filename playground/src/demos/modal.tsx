import { useState } from 'react'
import { Button } from '@/components/button'
import { Modal, ModalBody, ModalFooter, ModalHeader } from '@/components/modal'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

export const modalDemo = defineDemo({
  component: 'Modal',
  description: 'Asks for a decision or a short task before going on, like confirming a delete. Traps focus and gives it back on close.',
  hook: 'useModalOverlay',
  accessibility: 'Named by ModalHeader and described by its description. Without a header it needs an aria-label. An error in the footer is announced when it appears.',
  props: {
    size: enumProp(['sm', 'md', 'lg', 'xl', '2xl', 'full'], 'md'),
    isDismissable: boolProp(true),
    hideCloseButton: boolProp(),
    description: boolProp(false, { demoOnly: true, label: 'Header description' }),
    errorMessage: boolProp(false, { demoOnly: true, label: 'Footer error' }),
  },
  examples: [],
  code: (values) =>
    `<Modal\n  isOpen={isOpen}\n  onOpenChange={setIsOpen}${values.size !== 'md' ? `\n  size="${values.size}"` : ''}${!values.isDismissable ? '\n  isDismissable={false}' : ''}${values.hideCloseButton ? '\n  hideCloseButton' : ''}\n>\n  <ModalHeader${values.description ? ' description="Everyone with access loses it too."' : ''}>Delete project</ModalHeader>\n  <ModalBody>...</ModalBody>\n  <ModalFooter${values.errorMessage ? ' errorMessage={error}' : ''}>...</ModalFooter>\n</Modal>`,
  Preview: function ModalPreview({ values }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Open modal</Button>
        <Modal isOpen={isOpen} onOpenChange={setIsOpen} size={values.size} isDismissable={values.isDismissable} hideCloseButton={values.hideCloseButton}>
          <ModalHeader description={values.description ? 'Everyone with access loses it too.' : undefined}>Delete project</ModalHeader>
          <ModalBody>This will permanently delete the project and all of its data. This action cannot be undone.</ModalBody>
          <ModalFooter errorMessage={values.errorMessage ? "Couldn't reach the server, try again." : undefined}>
            <Button variant="light" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color="danger" onPress={() => setIsOpen(false)}>
              Delete
            </Button>
          </ModalFooter>
        </Modal>
      </>
    )
  },
})
