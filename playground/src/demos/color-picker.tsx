import { useState } from 'react'
import { ColorPicker } from '@/components/color-picker'
import { boolProp, defineDemo, textProp } from '../lib/demo'

const swatchSet = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff', '#000000']

export const colorPickerDemo = defineDemo({
  component: 'ColorPicker',
  description: 'When the user can pick any color, like an accent. For a few fixed choices, swatches alone are quicker.',
  hook: 'useColorArea',
  props: {
    label: textProp('', { initial: 'Accent' }),
    showInput: boolProp(true),
    swatches: boolProp(false, { initial: true, type: 'string[]', code: (on) => (on ? 'swatches={[...]}' : null) }),
    isDisabled: boolProp(),
  },
  code: (values) =>
    `<ColorPicker${values.label ? ` label="${values.label}"` : ''}\n  value={color}\n  onChange={setColor}${values.swatches ? '\n  swatches={[...]}' : ''}${values.showInput ? '' : '\n  showInput={false}'}${values.isDisabled ? '\n  isDisabled' : ''}\n/>`,
  Preview: function ColorPickerPreview({ values }) {
    const [value, setValue] = useState('#3b82f6')
    const [committed, setCommitted] = useState('#3b82f6')
    return (
      <div className="flex flex-col items-start gap-4">
        <ColorPicker
          label={values.label || undefined}
          value={value}
          onChange={setValue}
          onChangeEnd={setCommitted}
          showInput={values.showInput}
          swatches={values.swatches ? swatchSet : undefined}
          isDisabled={values.isDisabled}
        />
        <p className="font-mono text-xs text-foreground/60" data-testid="color-readout">
          value {value} · committed {committed}
        </p>
      </div>
    )
  },
})
