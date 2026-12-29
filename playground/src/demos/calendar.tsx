import { useState } from 'react'
import { getLocalTimeZone, today } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import { Calendar } from '@/components/calendar'
import { boolProp, defineDemo } from '../lib/demo'

export const calendarDemo = defineDemo({
  component: 'Calendar',
  description: 'A month grid for picking one date. Inside a form, a date picker takes less room.',
  hook: 'useCalendar',
  props: {
    isDisabled: boolProp(),
  },
  code: (values) => `<Calendar\n  aria-label="Date"\n  value={value}\n  onChange={setValue}${values.isDisabled ? '\n  isDisabled' : ''}\n/>`,
  Preview: function CalendarPreview({ values }) {
    const [value, setValue] = useState<DateValue | null>(today(getLocalTimeZone()))
    return <Calendar aria-label="Date" value={value} onChange={setValue} isDisabled={values.isDisabled} />
  },
})
