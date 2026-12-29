import { Link } from '@/components/link'
import { boolProp, defineDemo, enumProp, jsx, textProp, threeSizes } from '../lib/demo'

const props = {
  underline: enumProp(['none', 'hover', 'always'], 'hover'),
  size: enumProp(threeSizes, 'md'),
  label: textProp('Visit the docs', { isChildren: true }),
  isDisabled: boolProp(),
}

export const linkDemo = defineDemo({
  component: 'Link',
  description: 'Goes somewhere, another page or another site. Use a button for actions.',
  hook: 'useLink',
  props,
  code: (values) => jsx('Link', props, values, ['href="/docs"']),
  Preview: ({ values }) => (
    <Link href="#" underline={values.underline} size={values.size} isDisabled={values.isDisabled}>
      {values.label}
    </Link>
  ),
})
