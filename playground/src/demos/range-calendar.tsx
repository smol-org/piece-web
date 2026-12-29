import { useState } from 'react'
import { getLocalTimeZone, today } from '@internationalized/date'
import type { DateRange } from 'react-stately'
import { RangeCalendar } from '@/components/range-calendar'
import { boolProp, defineDemo } from '../lib/demo'

export const rangeCalendarDemo = defineDemo({
  component: 'RangeCalendar',
  description: 'A month grid for picking a start and an end date, like a booking.',
  hook: 'useRangeCalendar',
  props: {
    isDisabled: boolProp(),
  },
  code: (values) => `<RangeCalendar\n  aria-label="Date range"\n  value={value}\n  onChange={setValue}${values.isDisabled ? '\n  isDisabled' : ''}\n/>`,
  Preview: function RangeCalendarPreview({ values }) {
    const [value, setValue] = useState<DateRange>(() => {
      const start = today(getLocalTimeZone())
      return { start, end: start.add({ days: 4 }) }
    })
    return <RangeCalendar aria-label="Date range" value={value} onChange={setValue} isDisabled={values.isDisabled} />
  },
})
