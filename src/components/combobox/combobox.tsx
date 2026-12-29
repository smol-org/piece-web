import { useEffect, useRef } from 'react'
import {
  DismissButton,
  FocusScope,
  mergeProps,
  Overlay,
  useButton,
  useComboBox,
  useFilter,
  useFocusRing,
  useHover,
  useOverlay,
  useOverlayPosition,
  VisuallyHidden,
} from 'react-aria'
import { useComboBoxState } from 'react-stately'
import type { AriaListBoxOptions, KeyboardEvents } from 'react-aria'
import type { ComboBoxState, Key } from 'react-stately'
import type { SelectionMode } from 'react-stately/useComboBoxState'
import type { MouseEvent, ReactNode, RefObject } from 'react'
import { exitDuration } from '@/styles/motion'
import { usePresence } from '@/utils/use-presence'
import { combobox } from './combobox.styles'
import type { ComboboxProps } from './combobox.types'
import { useSelectedItems } from './use-selected-items'
import { useStableKeys } from './use-stable-keys'
import { FieldFrame } from '@/components/field'
import { Icon } from '@/components/icon'
import { ClearButton, ListBox, listbox, listboxMaxHeight, ListStatus, SelectedChips } from '@/components/listbox'
import { Spinner } from '@/components/spinner'
import { ChevronDownIcon } from '@/icons'

export function Combobox<T extends object, M extends SelectionMode = 'single'>(props: ComboboxProps<T, M>) {
  const {
    variant,
    size,
    radius,
    description,
    errorMessage,
    hideRequiredMark,
    emptyContent,
    isLoading,
    loadError,
    isClearable,
    fullWidth,
    className,
    ...comboBoxProps
  } = props
  const { label } = props
  const restProps = { ...comboBoxProps, value: useStableKeys(props.value) }
  const isMultiple = props.selectionMode === 'multiple'
  const canEdit = !props.isDisabled && !props.isReadOnly

  const { contains } = useFilter({ sensitivity: 'base' })
  const state = useComboBoxState({
    ...restProps,
    defaultFilter: contains,
    // Any text is fine with allowsCustomValue, so "No results" would read like an error
    allowsEmptyCollection: !props.allowsCustomValue || emptyContent !== undefined || isLoading || Boolean(loadError),
  })
  const selectedItems = useSelectedItems(state)

  const triggerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listBoxRef = useRef<HTMLUListElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const {
    labelProps,
    inputProps,
    buttonProps: triggerProps,
    listBoxProps,
    valueProps,
    descriptionProps,
    errorMessageProps,
    isInvalid,
  } = useComboBox(
    {
      ...restProps,
      // The hidden inputs carry the name, the text here is only a search
      name: isMultiple ? undefined : props.name,
      onKeyDown: handleKeyDown,
      inputRef,
      buttonRef,
      popoverRef,
      listBoxRef,
    },
    state,
  )
  const { buttonProps } = useButton(triggerProps, buttonRef)

  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled || restProps.isReadOnly })
  const { focusProps, isFocused, isFocusVisible } = useFocusRing()

  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  function handleKeyDown(event: Parameters<NonNullable<KeyboardEvents['onKeyDown']>>[0]) {
    props.onKeyDown?.(event)
    const last = selectedItems.at(-1)
    // Not on repeat, so holding the key to delete text stops before the choices
    if (event.key === 'Backspace' && !event.repeat && isMultiple && canEdit && state.inputValue === '' && last) {
      removeKey(last.key)
    }
  }

  function removeKey(key: Key) {
    state.setValue(selectedItems.map((item) => item.key).filter((selected) => selected !== key))
  }

  function clear() {
    state.setValue(null)
    state.setInputValue('')
    inputRef.current?.focus()
  }

  // react-aria only opens on typing, arrow keys and the button
  function openFromField(event: MouseEvent<HTMLDivElement>) {
    if (state.isOpen || restProps.isDisabled || restProps.isReadOnly) return
    if (event.target instanceof Element && event.target.closest('button')) return
    inputRef.current?.focus()
    // Typing then replaces the current choice instead of adding to its name
    inputRef.current?.select()
    state.open(null, 'manual')
  }

  const styles = combobox({ variant, size, radius })

  return (
    <FieldFrame
      label={label}
      description={description}
      errorMessage={errorMessage}
      isInvalid={isInvalid}
      isRequired={restProps.isRequired}
      hideRequiredMark={hideRequiredMark}
      isDisabled={restProps.isDisabled}
      labelProps={labelProps}
      descriptionProps={descriptionProps}
      errorMessageProps={errorMessageProps}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        ref={triggerRef}
        {...hoverProps}
        onClick={openFromField}
        className={styles.inputWrapper()}
        data-hover={isHovered}
        data-focused={isFocused}
        data-focus-visible={isFocusVisible}
        data-disabled={restProps.isDisabled}
        data-readonly={restProps.isReadOnly}
        data-invalid={isInvalid}
      >
        <input {...mergeProps(inputProps, focusProps)} ref={inputRef} className={styles.input()} />
        {isClearable ? (
          <ClearButton
            onPress={clear}
            isHidden={!canEdit || (selectedItems.length === 0 && state.inputValue === '')}
            excludeFromTabOrder
            preventFocusOnPress
          />
        ) : null}
        <button {...buttonProps} ref={buttonRef} className={styles.trigger()}>
          {isLoading ? (
            <Spinner className={styles.spinner()} />
          ) : (
            <Icon icon={ChevronDownIcon} className={styles.triggerIcon()} data-open={state.isOpen} />
          )}
        </button>
      </div>
      {isMultiple && selectedItems.length > 0 ? (
        <>
          <VisuallyHidden {...valueProps}>{selectedItems.map((item) => item.textValue).join(', ')}</VisuallyHidden>
          <SelectedChips items={selectedItems} size={size} onRemove={canEdit ? removeKey : undefined} />
          {props.name
            ? selectedItems.map((item) => (
                <input
                  key={item.key}
                  type="hidden"
                  name={props.name}
                  form={props.form}
                  value={item.key}
                  disabled={props.isDisabled}
                />
              ))
            : null}
        </>
      ) : null}
      {isMounted ? (
        <ComboboxPopover
          state={state}
          triggerRef={triggerRef}
          popoverRef={popoverRef}
          listBoxRef={listBoxRef}
          listBoxProps={listBoxProps}
          emptyContent={emptyContent}
          isLoading={isLoading}
          loadError={loadError}
          isExiting={isExiting}
        />
      ) : null}
    </FieldFrame>
  )
}

interface ComboboxPopoverProps<T, M extends SelectionMode> {
  state: ComboBoxState<T, M>
  triggerRef: RefObject<HTMLDivElement | null>
  popoverRef: RefObject<HTMLDivElement | null>
  listBoxRef: RefObject<HTMLUListElement | null>
  listBoxProps: AriaListBoxOptions<T>
  emptyContent: ReactNode
  isLoading: boolean | undefined
  loadError: ReactNode
  isExiting: boolean
}

function ComboboxPopover<T, M extends SelectionMode>({
  state,
  triggerRef,
  popoverRef,
  listBoxRef,
  listBoxProps,
  emptyContent = 'No results',
  isLoading,
  loadError,
  isExiting,
}: ComboboxPopoverProps<T, M>) {
  // useOverlay + useOverlayPosition directly, not usePopover: usePopover's
  // ariaHideOutside makes everything outside the popover inert while open,
  // including the trigger input (a sibling, not a descendant, of the
  // popover). Since typing opens the menu immediately (menuTrigger: 'input'),
  // that raced with every keystroke and also left the rest of the page
  // permanently inert if closed via selection instead of outside click.
  const { overlayProps } = useOverlay(
    {
      isOpen: state.isOpen,
      onClose: state.close,
      shouldCloseOnBlur: true,
      isDismissable: true,
      // The field handles its own clicks, closing here would open it right again
      shouldCloseOnInteractOutside: (element) => !triggerRef.current?.contains(element),
    },
    popoverRef,
  )
  const { overlayProps: positionProps, placement } = useOverlayPosition({
    targetRef: triggerRef,
    overlayRef: popoverRef,
    placement: 'bottom start',
    offset: 6,
    maxHeight: listboxMaxHeight,
    isOpen: state.isOpen,
  })
  const popoverProps = mergeProps(overlayProps, positionProps)

  // Arrow keys open on the first or last option, which scrolls by itself
  const opensAtSelected = state.isOpen && state.focusStrategy === null
  useEffect(() => {
    const popover = popoverRef.current
    const selected = popover?.querySelector<HTMLElement>('[data-selected=true]')
    if (!opensAtSelected || !popover || !selected) return
    popover.scrollTop = selected.offsetTop - (popover.clientHeight - selected.offsetHeight) / 2
  }, [opensAtSelected, popoverRef])

  const status = (
    <ListStatus isEmpty={state.collection.size === 0} emptyContent={emptyContent} isLoading={isLoading} loadError={loadError} />
  )

  return (
    <Overlay>
      <FocusScope restoreFocus>
        <div
          {...popoverProps}
          ref={popoverRef}
          className={listbox().popover()}
          style={{ ...popoverProps.style, width: triggerRef.current?.offsetWidth }}
          data-placement={placement}
          data-exiting={isExiting}
        >
          <DismissButton onDismiss={state.close} />
          <ListBox state={state} listBoxProps={listBoxProps} listBoxRef={listBoxRef} status={status} />
          <DismissButton onDismiss={state.close} />
        </div>
      </FocusScope>
    </Overlay>
  )
}
