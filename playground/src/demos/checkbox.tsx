import { Checkbox } from '@/components/checkbox'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const checkboxDemo = defineDemo({
  component: 'Checkbox',
  description: "For options that can be on together, or a yes or no that's confirmed later with a button, like accepting terms.",
  hook: 'useCheckbox',
  accessibility: 'Named by its label. The description is read after it.',
  props: {
    color: enumProp(colors, 'primary'),
    size: enumProp(threeSizes, 'md'),
    label: textProp('I agree to the terms', { isChildren: true }),
    description: textProp('', { initial: 'You can read them again under Settings.', type: 'ReactNode' }),
    labelPlacement: enumProp(['end', 'start'], 'end'),
    defaultSelected: boolProp(false, { initial: true }),
    isIndeterminate: boolProp(),
    isInvalid: boolProp(),
    isDisabled: boolProp(),
  },
  Preview: ({ values }) => (
    <Checkbox
      key={String(values.defaultSelected)}
      color={values.color}
      size={values.size}
      defaultSelected={values.defaultSelected}
      isIndeterminate={values.isIndeterminate}
      isInvalid={values.isInvalid}
      isDisabled={values.isDisabled}
      description={values.description || undefined}
      labelPlacement={values.labelPlacement}
      className={values.labelPlacement === 'start' ? 'max-w-96' : undefined}
    >
      {values.label}
    </Checkbox>
  ),
})
