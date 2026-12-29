import type { CalendarProps as AriaCalendarStateProps, DateValue } from 'react-stately'

export interface CalendarProps<T extends DateValue> extends AriaCalendarStateProps<T> {
  'aria-label'?: string
  className?: string
}
