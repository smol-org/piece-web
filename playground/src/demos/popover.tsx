import { Button } from '@/components/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/popover'
import { defineDemo, enumProp } from '../lib/demo'

export const popoverDemo = defineDemo({
  component: 'Popover',
  description: 'Floating content anchored to a trigger, for a few quick choices. Descriptions and settings belong in the page or a modal.',
  hook: 'usePopover',
  props: {
    placement: enumProp(['top', 'bottom', 'left', 'right'], 'bottom'),
  },
  examples: [],
  code: (values) =>
    `<Popover>\n  <PopoverTrigger>\n    <Button>Open</Button>\n  </PopoverTrigger>\n  <PopoverContent${values.placement !== 'bottom' ? ` placement="${values.placement}"` : ''}>\n    ...\n  </PopoverContent>\n</Popover>`,
  Preview: ({ values }) => (
    <Popover>
      <PopoverTrigger>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent placement={values.placement}>
        <p className="max-w-56 text-foreground">This is a generic popover. It can hold any content and positions itself relative to the trigger.</p>
      </PopoverContent>
    </Popover>
  ),
})
