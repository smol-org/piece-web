import * as icons from '@/icons'
import { Icon } from '@/components/icon'
import { defineDemo, enumProp, numberProp, textProp } from '../lib/demo'

type IconName = keyof typeof icons
// Object.keys only promises strings, but these are exactly the module's exports.
const iconNames = Object.keys(icons) as IconName[]

export const iconDemo = defineDemo({
  component: 'Icon',
  description: 'An icon from the set piece-web comes with. It has the color of the text around it.',
  accessibility: 'Hidden from screen readers unless it has an aria-label. Give it one only when nothing next to it says what it means.',
  props: {
    icon: enumProp(iconNames, 'SearchIcon', { type: 'IconData', code: (name) => `icon={${name}}` }),
    variant: enumProp(['stroke', 'solid', 'duotone'], 'stroke'),
    size: numberProp(16, 12, 48, { initial: 32 }),
    'aria-label': textProp(''),
  },
  Preview: ({ values }) => (
    <Icon icon={icons[values.icon]} variant={values.variant} size={values.size} aria-label={values['aria-label'] || undefined} />
  ),
})
