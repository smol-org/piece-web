import { Slider } from '@/components/slider'
import { boolProp, defineDemo, numberProp, textProp } from '../lib/demo'

export const sliderDemo = defineDemo({
  component: 'Slider',
  description: "For a value in a range that doesn't have to be exact, like volume or opacity.",
  hook: 'useSlider',
  props: {
    label: textProp('', { initial: 'Volume' }),
    showOutput: boolProp(false, { initial: true }),
    defaultValue: numberProp(0, 0, 100, { initial: 50 }),
    isDisabled: boolProp(),
  },
  Preview: ({ values }) => (
    <Slider
      key={values.defaultValue}
      label={values.label || undefined}
      showOutput={values.showOutput}
      defaultValue={values.defaultValue}
      isDisabled={values.isDisabled}
      className="w-72"
    />
  ),
})
