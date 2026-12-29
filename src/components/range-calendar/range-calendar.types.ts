import type { RangeCalendarProps as AriaRangeCalendarStateProps, DateValue } from 'react-stately'

export interface RangeCalendarProps<T extends DateValue> extends AriaRangeCalendarStateProps<T> {
  'aria-label'?: string
  className?: string
}
