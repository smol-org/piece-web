import { useEffect, useRef } from 'react'
import {
  DismissButton,
  FocusScope,
  HiddenSelect,
  mergeProps,
  Overlay,
  useButton,
  useFocusRing,
  useHover,
  usePopover,
  useSelect,
  VisuallyHidden,
} from 'react-aria'
import { useSelectState } from 'react-stately'
import type { AriaListBoxOptions } from 'react-aria'
import type { Key, SelectState } from 'react-stately'
import type { SelectionMode } from 'react-stately/useSelectState'
import type { ReactNode, RefObject } from 'react'
import { exitDuration } from '@/styles/motion'
import { usePresence } from '@/utils/use-presence'
import { select } from './select.styles'
import type { SelectProps } from './select.types'
import { FieldFrame } from '@/components/field'
import { Icon } from '@/components/icon'
import { ClearButton, ListBox, listbox, listboxMaxHeight, ListStatus, SelectedChips } from '@/components/listbox'
import { Spinner } from '@/components/spinner'
import { ChevronDownIcon } from '@/icons'

export function Select<T extends object, M extends SelectionMode = 'single'>(props: SelectProps<T, M>) {
  const {
    variant,
    size,
    radius,
    label,
    description,
    errorMessage,
    hideRequiredMark,
    emptyContent = 'No options',
    isLoading,
    loadError,
    isClearable,
    fullWidth,
    className,
    placeholder = 'Select an option',
    ...restProps
  } = props

  // It opens without options too, or a press would seem to do nothing
  const state = useSelectState({ ...restProps, allowsEmptyCollection: true })

  const frameRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const listBoxRef = useRef<HTMLUListElement>(null)

  const { labelProps, triggerProps, valueProps, menuProps, errorMessageProps, descriptionProps, isInvalid } =
    useSelect({ ...restProps, label }, state, triggerRef)

  const { buttonProps } = useButton(triggerProps, triggerRef)
  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled })
  const { focusProps, isFocused, isFocusVisible } = useFocusRing()

  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  // The listbox normally focuses an option itself, but if the collection is
  // empty there's nothing tabbable, and Escape would have nowhere to bubble
  // from since usePopover makes the rest of the page inert while open.
  useEffect(() => {
    if (state.isOpen && !popoverRef.current?.contains(document.activeElement)) {
      popoverRef.current?.focus()
    }
  }, [state.isOpen])

  const { selectedItems } = state
  const hasChips = restProps.selectionMode === 'multiple' && selectedItems.length > 0

  function removeKey(key: Key) {
    state.setValue([...state.selectionManager.selectedKeys].filter((selected) => selected !== key))
    state.commitValidation()
  }

  function clear() {
    state.setValue(null)
    state.commitValidation()
    // The button is about to unmount
    triggerRef.current?.focus()
  }

  const styles = select({ variant, size, radius, hasChips })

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
      <HiddenSelect state={state} triggerRef={triggerRef} label={label} name={restProps.name} />
      <div
        {...hoverProps}
        ref={frameRef}
        className={styles.frame()}
        data-hover={isHovered}
        data-focused={isFocused || state.isOpen}
        data-focus-visible={isFocusVisible}
        data-disabled={restProps.isDisabled}
        data-invalid={isInvalid}
      >
        <button {...mergeProps(buttonProps, focusProps)} ref={triggerRef} className={styles.trigger()} />
        {hasChips ? (
          <div className={styles.chips()}>
            <VisuallyHidden {...valueProps}>{selectedItems.map((item) => item.textValue).join(', ')}</VisuallyHidden>
            <SelectedChips items={selectedItems} size={size} onRemove={restProps.isDisabled ? undefined : removeKey} />
          </div>
        ) : (
          <span {...valueProps} className={styles.value()} data-placeholder={selectedItems.length === 0}>
            {selectedItems[0]?.rendered ?? placeholder}
          </span>
        )}
        {isClearable && selectedItems.length > 0 && !restProps.isDisabled ? (
          <span className={styles.actions()}>
            <ClearButton onPress={clear} />
          </span>
        ) : null}
        {isLoading ? (
          <Spinner className={styles.spinner()} />
        ) : (
          <Icon icon={ChevronDownIcon} className={styles.triggerIcon()} data-open={state.isOpen} />
        )}
      </div>
      {isMounted ? (
        <SelectPopover
          state={state}
          frameRef={frameRef}
          popoverRef={popoverRef}
          listBoxRef={listBoxRef}
          menuProps={menuProps}
          status={
            <ListStatus isEmpty={state.collection.size === 0} emptyContent={emptyContent} isLoading={isLoading} loadError={loadError} />
          }
          isExiting={isExiting}
        />
      ) : null}
    </FieldFrame>
  )
}

interface SelectPopoverProps<T, M extends SelectionMode> {
  state: SelectState<T, M>
  frameRef: RefObject<HTMLDivElement | null>
  popoverRef: RefObject<HTMLDivElement | null>
  listBoxRef: RefObject<HTMLUListElement | null>
  menuProps: AriaListBoxOptions<T>
  status: ReactNode
  isExiting: boolean
}

// Its own component so usePopover only runs while the popover is mounted.
function SelectPopover<T, M extends SelectionMode>({
  state,
  frameRef,
  popoverRef,
  listBoxRef,
  menuProps,
  status,
  isExiting,
}: SelectPopoverProps<T, M>) {
  const { popoverProps, placement } = usePopover(
    { triggerRef: frameRef, popoverRef, placement: 'bottom start', offset: 6, maxHeight: listboxMaxHeight },
    state,
  )

  return (
    <Overlay>
      <FocusScope restoreFocus>
        <div
          {...popoverProps}
          ref={popoverRef}
          tabIndex={-1}
          className={listbox().popover()}
          style={{ ...popoverProps.style, width: frameRef.current?.offsetWidth }}
          data-placement={placement}
          data-exiting={isExiting}
        >
          <DismissButton onDismiss={state.close} />
          <ListBox state={state} listBoxProps={menuProps} listBoxRef={listBoxRef} status={status} />
          <DismissButton onDismiss={state.close} />
        </div>
      </FocusScope>
    </Overlay>
  )
}
