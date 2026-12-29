import { useRef } from 'react'
import { useLocale, useRangeCalendar } from 'react-aria'
import { useRangeCalendarState } from 'react-stately'
import { createCalendar } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import { CalendarView } from '@/components/calendar'
import type { RangeCalendarProps } from './range-calendar.types'

export function RangeCalendar<T extends DateValue>(props: RangeCalendarProps<T>) {
  const { className, ...restProps } = props

  const { locale } = useLocale()
  const state = useRangeCalendarState({ ...restProps, locale, createCalendar })
  const ref = useRef<HTMLDivElement>(null)
  const aria = useRangeCalendar(restProps, state, ref)

  return <CalendarView state={state} aria={aria} calendarRef={ref} className={className} />
}
