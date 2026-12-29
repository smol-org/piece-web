import { useRef } from 'react'
import { mergeProps, useButton, useCalendarCell, useCalendarGrid, useFocusRing, useHover, useLocale } from 'react-aria'
import { getLocalTimeZone, getWeeksInMonth, isSameDay, today } from '@internationalized/date'
import type { AriaButtonProps, CalendarAria } from 'react-aria'
import type { CalendarState, RangeCalendarState } from 'react-stately'
import type { CalendarDate } from '@internationalized/date'
import type { ReactNode, RefObject } from 'react'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { Icon } from '@/components/icon'
import { ChevronLeftIcon, ChevronRightIcon } from '@/icons'
import { calendar } from './calendar.styles'
import type { CalendarStyles } from './calendar.styles'

type AnyCalendarState = CalendarState | RangeCalendarState

interface CalendarViewProps {
  state: AnyCalendarState
  aria: CalendarAria
  calendarRef?: RefObject<HTMLDivElement | null>
  className?: string
}

// The header and grid Calendar and RangeCalendar share. Each calls its own state and calendar hooks.
export function CalendarView({ state, aria, calendarRef, className }: CalendarViewProps) {
  const styles = calendar()

  return (
    <div {...aria.calendarProps} ref={calendarRef} className={cn(styles.base(), className)}>
      <div className={styles.header()}>
        <NavButton {...aria.prevButtonProps} styles={styles}>
          <Icon icon={ChevronLeftIcon} />
        </NavButton>
        <h2 className={styles.title()}>{aria.title}</h2>
        <NavButton {...aria.nextButtonProps} styles={styles}>
          <Icon icon={ChevronRightIcon} />
        </NavButton>
      </div>
      <CalendarGrid state={state} styles={styles} />
    </div>
  )
}

function NavButton({ styles, children, ...props }: AriaButtonProps & { styles: CalendarStyles; children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps, isPressed } = useButton(mergeProps(props, { onPressStart }), ref)
  const { hoverProps, isHovered } = useHover({ isDisabled: props.isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.navButton()}
      data-hover={isHovered}
      data-pressed={isPressed}
      data-pop={pop}
      data-focus-visible={isFocusVisible}
      data-disabled={props.isDisabled}
    >
      {children}
    </button>
  )
}

function CalendarGrid({ state, styles }: { state: AnyCalendarState; styles: CalendarStyles }) {
  const { locale } = useLocale()
  const { gridProps, headerProps, weekDays } = useCalendarGrid({}, state)
  const weeksInMonth = getWeeksInMonth(state.visibleRange.start, locale)

  return (
    <table {...gridProps} className={styles.grid()}>
      <thead {...headerProps}>
        <tr>
          {weekDays.map((day, index) => (
            <th key={index} className={styles.headerCell()}>
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[...new Array(weeksInMonth).keys()].map((weekIndex) => (
          <tr key={weekIndex}>
            {state
              .getDatesInWeek(weekIndex)
              .map((date, i) => (date ? <CalendarCell key={i} state={state} date={date} styles={styles} /> : <td key={i} />))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function CalendarCell({ state, date, styles }: { state: AnyCalendarState; date: CalendarDate; styles: CalendarStyles }) {
  const ref = useRef<HTMLDivElement>(null)
  const { cellProps, buttonProps, isSelected, isDisabled, isUnavailable, isOutsideVisibleRange, formattedDate } =
    useCalendarCell({ date }, state, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled: isDisabled || isUnavailable })
  const { focusProps, isFocusVisible } = useFocusRing()

  const isToday = isSameDay(date, today(getLocalTimeZone()))
  const range = 'highlightedRange' in state ? state.highlightedRange : null
  const isRange = range !== null
  const isSelectionStart = isSelected && (!isRange || isSameDay(date, range.start))
  const isSelectionEnd = isSelected && (!isRange || isSameDay(date, range.end))

  return (
    <td {...cellProps} className={styles.cell()}>
      <div
        className={styles.cellWrap()}
        data-in-range={isRange && isSelected}
        data-selection-start={isSelectionStart}
        data-selection-end={isSelectionEnd}
      >
        <div
          {...mergeProps(buttonProps, hoverProps, focusProps)}
          ref={ref}
          hidden={isOutsideVisibleRange}
          className={styles.cellButton()}
          data-hover={isHovered}
          data-selected={isSelected}
          data-selection-start={isSelectionStart}
          data-selection-end={isSelectionEnd}
          data-disabled={isDisabled}
          data-unavailable={isUnavailable}
          data-today={isToday}
          data-focus-visible={isFocusVisible}
        >
          {formattedDate}
        </div>
      </div>
    </td>
  )
}
