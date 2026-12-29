import { useState } from 'react'
import { Button } from '@/components/button'
import { Drawer, DrawerBody, DrawerFooter, DrawerHeader } from '@/components/drawer'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

export const drawerDemo = defineDemo({
  component: 'Drawer',
  description: 'A panel that slides in from an edge for a longer task beside the page, like editing a record.',
  hook: 'useModalOverlay',
  accessibility: 'Named by DrawerHeader and described by its description. Without a header it needs an aria-label. An error in the footer is announced when it appears.',
  props: {
    placement: enumProp(['left', 'right', 'top', 'bottom'], 'right'),
    size: enumProp(['sm', 'md', 'lg', 'xl', 'full'], 'md'),
    isDismissable: boolProp(true),
    hideCloseButton: boolProp(),
    description: boolProp(false, { demoOnly: true, label: 'Header description' }),
    errorMessage: boolProp(false, { demoOnly: true, label: 'Footer error' }),
  },
  examples: [],
  code: (values) =>
    `<Drawer\n  isOpen={isOpen}\n  onOpenChange={setIsOpen}${values.placement !== 'right' ? `\n  placement="${values.placement}"` : ''}${values.size !== 'md' ? `\n  size="${values.size}"` : ''}${!values.isDismissable ? '\n  isDismissable={false}' : ''}${values.hideCloseButton ? '\n  hideCloseButton' : ''}\n>\n  <DrawerHeader${values.description ? ' description="Everyone in the panel can see this."' : ''}>Edit profile</DrawerHeader>\n  <DrawerBody>...</DrawerBody>\n  <DrawerFooter${values.errorMessage ? ' errorMessage={error}' : ''}>...</DrawerFooter>\n</Drawer>`,
  Preview: function DrawerPreview({ values }) {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Open drawer</Button>
        <Drawer
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          placement={values.placement}
          size={values.size}
          isDismissable={values.isDismissable}
          hideCloseButton={values.hideCloseButton}
        >
          <DrawerHeader description={values.description ? 'Everyone in the panel can see this.' : undefined}>Edit profile</DrawerHeader>
          <DrawerBody>This is a side sheet using the same overlay mechanics as Modal, positioned at the {values.placement} edge.</DrawerBody>
          <DrawerFooter errorMessage={values.errorMessage ? "Couldn't reach the server, try again." : undefined}>
            <Button variant="light" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color="primary" onPress={() => setIsOpen(false)}>
              Save
            </Button>
          </DrawerFooter>
        </Drawer>
      </>
    )
  },
})
