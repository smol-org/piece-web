import { NumberInput } from '@/components/number-input'
import { boolProp, defineDemo, enumProp, jsx, textProp, threeSizes } from '../lib/demo'

const props = {
  variant: enumProp(['flat', 'flat-strong', 'faded', 'outline'], 'flat'),
  size: enumProp(threeSizes, 'md'),
  label: textProp('Quantity'),
  isReadOnly: boolProp(),
  isDisabled: boolProp(),
}

export const numberInputDemo = defineDemo({
  component: 'NumberInput',
  description: 'A number with steppers, for counts and limits. Typing, arrow keys and the wheel all work.',
  hook: 'useNumberField',
  props,
  exampleLayout: 'stack',
  code: (values) => jsx('NumberInput', props, values, ['minValue={0}', 'maxValue={99}']),
  Preview: ({ values }) => (
    <NumberInput
      variant={values.variant}
      size={values.size}
      label={values.label}
      isReadOnly={values.isReadOnly}
      isDisabled={values.isDisabled}
      minValue={0}
      maxValue={99}
      defaultValue={1}
    />
  ),
})
