import { Radio, RadioGroup } from '@/components/radio'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const radioDemo = defineDemo({
  component: 'RadioGroup',
  description: 'For picking exactly one of a few options that all fit on screen. More than five or six, use a select.',
  hook: 'useRadioGroup',
  props: {
    orientation: enumProp(['vertical', 'horizontal'], 'vertical'),
    color: enumProp(colors, 'primary'),
    size: enumProp(threeSizes, 'md'),
    label: textProp('Plan'),
    isDisabled: boolProp(),
  },
  examples: ['color', 'size'],
  code: (values) =>
    `<RadioGroup label="${values.label}"${values.orientation !== 'vertical' ? ` orientation="${values.orientation}"` : ''}${values.color !== 'primary' ? ` color="${values.color}"` : ''}${values.size !== 'md' ? ` size="${values.size}"` : ''}${values.isDisabled ? ' isDisabled' : ''}>\n  <Radio value="free">Free</Radio>\n  <Radio value="pro">Pro</Radio>\n  <Radio value="team">Team</Radio>\n</RadioGroup>`,
  Preview: ({ values }) => (
    <RadioGroup
      label={values.label}
      orientation={values.orientation}
      color={values.color}
      size={values.size}
      isDisabled={values.isDisabled}
      defaultValue="pro"
    >
      <Radio value="free">Free</Radio>
      <Radio value="pro">Pro</Radio>
      <Radio value="team">Team</Radio>
    </RadioGroup>
  ),
})
