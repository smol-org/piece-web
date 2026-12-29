import { useCalendar, useLocale } from 'react-aria'
import { useCalendarState } from 'react-stately'
import { createCalendar } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import { CalendarView } from './calendar-view'
import type { CalendarProps } from './calendar.types'

export function Calendar<T extends DateValue>(props: CalendarProps<T>) {
  const { className, ...restProps } = props

  const { locale } = useLocale()
  const state = useCalendarState({ ...restProps, locale, createCalendar })
  const aria = useCalendar(restProps, state)

  return <CalendarView state={state} aria={aria} className={className} />
}
