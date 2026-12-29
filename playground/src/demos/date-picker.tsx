import { useState } from 'react'
import type { DateValue } from '@internationalized/date'
import { DatePicker } from '@/components/date-picker'
import { boolProp, defineDemo, enumProp, textProp } from '../lib/demo'

export const datePickerDemo = defineDemo({
  component: 'DatePicker',
  description: 'A date field with a calendar popover. Typing works too, segment by segment.',
  hook: 'useDatePicker',
  props: {
    variant: enumProp(['flat', 'flat-strong', 'faded', 'outline'], 'flat'),
    label: textProp('', { initial: 'Appointment date' }),
    fullWidth: boolProp(),
    isReadOnly: boolProp(),
    isDisabled: boolProp(),
  },
  exampleLayout: 'stack',
  code: (values) =>
    `<DatePicker${values.variant !== 'flat' ? `\n  variant="${values.variant}"` : ''}${values.label ? `\n  label="${values.label}"` : ''}\n  value={value}\n  onChange={setValue}${values.fullWidth ? '\n  fullWidth' : ''}${values.isDisabled ? '\n  isDisabled' : ''}\n/>`,
  Preview: function DatePickerPreview({ values }) {
    const [value, setValue] = useState<DateValue | null>(null)
    return (
      <DatePicker
        label={values.label}
        variant={values.variant}
        value={value}
        onChange={setValue}
        fullWidth={values.fullWidth}
        isReadOnly={values.isReadOnly}
        isDisabled={values.isDisabled}
      />
    )
  },
})
