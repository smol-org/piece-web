import { Accordion, AccordionItem } from '@/components/accordion'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

const items = [
  { id: 'shipping', title: 'What are the shipping options?', content: 'We offer standard, express, and next day shipping depending on your location.' },
  { id: 'returns', title: 'What is your return policy?', content: 'Items can be returned within 30 days of delivery for a full refund.' },
  { id: 'support', title: 'How do I contact support?', content: 'Reach out through the contact form or email support directly, we usually reply within a day.' },
]

export const accordionDemo = defineDemo({
  component: 'Accordion',
  description: 'Sections that open and close, one at a time or several at once, like an FAQ.',
  hook: 'useDisclosure',
  props: {
    variant: enumProp(['light', 'outline', 'split'], 'light'),
    allowsMultipleExpanded: boolProp(),
    isDisabled: boolProp(),
  },
  exampleLayout: 'stack',
  code: (values) =>
    `<Accordion${values.variant !== 'light' ? `\n  variant="${values.variant}"` : ''}${values.allowsMultipleExpanded ? '\n  allowsMultipleExpanded' : ''}${values.isDisabled ? '\n  isDisabled' : ''}\n>\n  <AccordionItem id="shipping" title="What are the shipping options?">...</AccordionItem>\n  ...\n</Accordion>`,
  Preview: ({ values }) => (
    <div className="w-md max-w-full">
      <Accordion
        variant={values.variant}
        allowsMultipleExpanded={values.allowsMultipleExpanded}
        isDisabled={values.isDisabled}
        defaultExpandedKeys={['shipping']}
      >
        {items.map((item) => (
          <AccordionItem key={item.id} id={item.id} title={item.title}>
            {item.content}
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
})
