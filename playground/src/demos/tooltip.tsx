import { Button } from '@/components/button'
import { Tooltip } from '@/components/tooltip'
import { boolProp, defineDemo, enumProp, textProp } from '../lib/demo'

export const tooltipDemo = defineDemo({
  component: 'Tooltip',
  description: "A short hint on hover or focus, like what an icon button does. Don't put anything in it that people can't do without.",
  hook: 'useTooltip',
  props: {
    placement: enumProp(['top', 'bottom', 'left', 'right'], 'top'),
    content: textProp('', { initial: 'Add to favorites', type: 'ReactNode' }),
    isDisabled: boolProp(),
  },
  examples: [],
  code: (values) =>
    `<Tooltip content="${values.content}"${values.placement !== 'top' ? ` placement="${values.placement}"` : ''}${values.isDisabled ? ' isDisabled' : ''}>\n  <Button>Hover me</Button>\n</Tooltip>`,
  Preview: ({ values }) => (
    <Tooltip content={values.content} placement={values.placement} isDisabled={values.isDisabled}>
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  ),
})
