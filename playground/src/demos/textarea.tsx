import { Textarea } from '@/components/textarea'
import { boolProp, defineDemo, enumProp, numberProp, textProp } from '../lib/demo'

export const textareaDemo = defineDemo({
  component: 'Textarea',
  description: 'Several lines of text, like a message or a description.',
  hook: 'useTextField',
  props: {
    variant: enumProp(['flat', 'flat-strong', 'faded', 'outline'], 'flat'),
    radius: enumProp(['none', 'sm', 'md', 'lg', 'xl'], 'lg'),
    label: textProp('Description'),
    placeholder: textProp('', { initial: 'Tell us more...' }),
    maxLength: numberProp(0, 0, 1000, { initial: 200, code: (max) => (max ? `maxLength={${max}}` : null) }),
    showCounter: boolProp(false, { initial: true }),
    isRequired: boolProp(),
    fullWidth: boolProp(),
    isReadOnly: boolProp(),
    isDisabled: boolProp(),
  },
  exampleLayout: 'stack',
  Preview: ({ values }) => (
    <Textarea
      variant={values.variant}
      radius={values.radius}
      label={values.label}
      placeholder={values.placeholder}
      maxLength={values.maxLength || undefined}
      showCounter={values.showCounter}
      isRequired={values.isRequired}
      fullWidth={values.fullWidth}
      isReadOnly={values.isReadOnly}
      isDisabled={values.isDisabled}
      className={values.fullWidth ? 'w-full' : 'w-72'}
    />
  ),
})
