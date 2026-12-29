import { Kbd } from '@/components/kbd'
import { defineDemo, textProp } from '../lib/demo'

export const kbdDemo = defineDemo({
  component: 'Kbd',
  description:
    'Keycaps for a keyboard shortcut. Join the keys with a dash. "secondary" is Cmd on a Mac and Ctrl everywhere else, so one spelling fits both.',
  accessibility: 'The keys are read as they are written, in kbd elements.',
  props: {
    keys: textProp('', { initial: 'secondary-k' }),
  },
  Preview: ({ values }) => <Kbd keys={values.keys} />,
})
