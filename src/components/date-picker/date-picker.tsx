import { useEffect, useRef, useState } from 'react'
import {
  DismissButton,
  FocusScope,
  mergeProps,
  Overlay,
  useButton,
  useDateField,
  useDatePicker,
  useDateSegment,
  useDialog,
  useFocusRing,
  useFocusWithin,
  useHover,
  useLocale,
  useOverlay,
  useOverlayPosition,
  VisuallyHidden,
} from 'react-aria'
import { useDateFieldState, useDatePickerState } from 'react-stately'
import type { DatePickerState } from 'react-stately'
import type { RefObject } from 'react'
import { createCalendar } from '@internationalized/date'
import type { AriaButtonProps, AriaDateFieldProps, AriaDialogProps } from 'react-aria'
import type { DateFieldState, DateSegment as DateSegmentValue } from 'react-stately'
import type { DateValue } from '@internationalized/date'
import { exitDuration } from '@/styles/motion'
import { usePresence } from '@/utils/use-presence'
import { Calendar } from '@/components/calendar'
import type { CalendarProps } from '@/components/calendar'
import { datePicker } from './date-picker.styles'
import type { DatePickerProps } from './date-picker.types'
import { FieldFrame } from '@/components/field'
import { Icon } from '@/components/icon'
import { CalendarIcon } from '@/icons'

type DatePickerStyles = ReturnType<typeof datePicker>

export function DatePicker<T extends DateValue>(props: DatePickerProps<T>) {
  const { variant, size, radius, fullWidth, description, errorMessage, hideRequiredMark, className, ...restProps } = props
  const { label } = props

  const state = useDatePickerState(restProps)

  const groupRef = useRef<HTMLDivElement>(null)

  const {
    groupProps,
    labelProps,
    fieldProps,
    buttonProps,
    dialogProps: rawDialogProps,
    calendarProps,
    isInvalid,
    descriptionProps,
    errorMessageProps,
  } = useDatePicker(restProps, state, groupRef)

  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled || restProps.isReadOnly })
  const [isFocusWithin, setFocusWithin] = useState(false)
  const { focusWithinProps } = useFocusWithin({ isDisabled: restProps.isDisabled, onFocusWithinChange: setFocusWithin })

  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  const styles = datePicker({ variant, size, radius })

  return (
    <FieldFrame
      label={label}
      description={description}
      errorMessage={errorMessage}
      isInvalid={isInvalid}
      isRequired={restProps.isRequired}
      hideRequiredMark={hideRequiredMark}
      isDisabled={restProps.isDisabled}
      labelElement="span"
      labelProps={labelProps}
      descriptionProps={descriptionProps}
      errorMessageProps={errorMessageProps}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        {...mergeProps(groupProps, hoverProps, focusWithinProps)}
        ref={groupRef}
        className={styles.inputWrapper()}
        data-hover={isHovered}
        data-focused={isFocusWithin}
        data-focus-visible={isFocusWithin}
        data-disabled={restProps.isDisabled}
        data-readonly={restProps.isReadOnly}
        data-invalid={isInvalid}
      >
        <DateFieldGroup {...fieldProps} styles={styles} />
        <CalendarButton {...buttonProps} className={styles.triggerButton()} />
      </div>
      {isMounted ? (
        <DatePickerPopover
          state={state}
          groupRef={groupRef}
          dialogProps={rawDialogProps}
          calendarProps={calendarProps}
          isExiting={isExiting}
          className={styles.popover()}
        />
      ) : null}
    </FieldFrame>
  )
}

function CalendarButton({ className, ...ariaProps }: AriaButtonProps & { className: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton(ariaProps, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled: ariaProps.isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={CalendarIcon} />
    </button>
  )
}

interface DatePickerPopoverProps<T extends DateValue> {
  state: DatePickerState
  groupRef: RefObject<HTMLDivElement | null>
  dialogProps: AriaDialogProps
  calendarProps: CalendarProps<T>
  isExiting: boolean
  className: string
}

function DatePickerPopover<T extends DateValue>(props: DatePickerPopoverProps<T>) {
  const { state, groupRef, dialogProps: rawDialogProps, calendarProps, isExiting, className } = props
  const popoverRef = useRef<HTMLDivElement>(null)

  // useOverlay + useOverlayPosition directly, not usePopover: usePopover's
  // ariaHideOutside makes everything outside the popover inert while open,
  // including the trigger group (a sibling, not a descendant, of the
  // popover). The date segments must stay focusable and typable while the
  // calendar is open, and so must Combobox's input.
  const { overlayProps } = useOverlay(
    { isOpen: state.isOpen, onClose: state.close, shouldCloseOnBlur: true, isDismissable: true },
    popoverRef,
  )
  const { overlayProps: positionProps, placement } = useOverlayPosition({
    targetRef: groupRef,
    overlayRef: popoverRef,
    placement: 'bottom start',
    offset: 6,
    isOpen: state.isOpen,
  })
  const { dialogProps } = useDialog(rawDialogProps, popoverRef)
  const popoverProps = mergeProps(overlayProps, positionProps, dialogProps)

  // FocusScope's autoFocus only moves focus if the popover has a tabbable
  // child. Calendar always has one (the selected or today's cell), but this
  // matches the fallback used by every other popover-based field in this
  // library, in case that ever changes.
  useEffect(() => {
    if (state.isOpen && !popoverRef.current?.contains(document.activeElement)) {
      popoverRef.current?.focus()
    }
  }, [state.isOpen])

  return (
    <Overlay>
      <FocusScope restoreFocus>
        <div
          {...popoverProps}
          ref={popoverRef}
          tabIndex={-1}
          className={className}
          data-placement={placement}
          data-exiting={isExiting}
        >
          <DismissButton onDismiss={state.close} />
          {/* The popover is the frame, the calendar's own would sit inside it */}
          <Calendar {...calendarProps} className="rounded-none border-0 p-3" />
          <DismissButton onDismiss={state.close} />
        </div>
      </FocusScope>
    </Overlay>
  )
}

interface DateFieldGroupProps<T extends DateValue> extends AriaDateFieldProps<T> {
  styles: DatePickerStyles
}

function DateFieldGroup<T extends DateValue>(props: DateFieldGroupProps<T>) {
  const { styles, ...fieldProps } = props

  const { locale } = useLocale()
  const state = useDateFieldState({ ...fieldProps, locale, createCalendar })

  const ref = useRef<HTMLDivElement>(null)
  const { fieldProps: groupFieldProps, inputProps } = useDateField(fieldProps, state, ref)

  return (
    <div {...groupFieldProps} ref={ref} className={styles.segmentGroup()}>
      {state.segments.map((segment, i) => (
        <DateSegmentEl key={i} segment={segment} state={state} styles={styles} />
      ))}
      <VisuallyHidden>
        <input {...inputProps} />
      </VisuallyHidden>
    </div>
  )
}

interface DateSegmentElProps {
  segment: DateSegmentValue
  state: DateFieldState
  styles: DatePickerStyles
}

function DateSegmentEl({ segment, state, styles }: DateSegmentElProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { segmentProps } = useDateSegment(segment, state, ref)
  const { focusProps, isFocused } = useFocusRing()

  return (
    <div
      {...mergeProps(segmentProps, focusProps)}
      ref={ref}
      className={styles.segment()}
      data-placeholder={segment.isPlaceholder}
      data-focused={isFocused}
    >
      {segment.text}
    </div>
  )
}
