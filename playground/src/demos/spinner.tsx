import { Spinner } from '@/components/spinner'
import { defineDemo, enumProp, fourSizes, textProp } from '../lib/demo'

export const spinnerDemo = defineDemo({
  component: 'Spinner',
  description:
    'Something is loading and there is no telling how long it takes. It has the color of the text around it. Button shows one by itself with isLoading, and takes spinnerVariant.',
  accessibility:
    'Hidden from screen readers unless it has an aria-label. Give it one when no text next to it says what is loading. With reduced motion it fades slowly in place.',
  props: {
    variant: enumProp(['ring', 'arc', 'spokes', 'dots', 'pieces'], 'ring'),
    size: enumProp(fourSizes, 'md', { initial: 'xl' }),
    'aria-label': textProp('', { initial: 'Loading' }),
  },
  Preview: ({ values }) => <Spinner variant={values.variant} size={values.size} aria-label={values['aria-label'] || undefined} />,
})
