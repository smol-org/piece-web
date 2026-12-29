import { forwardRef, useRef, useState } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, useTextField } from 'react-aria'
import { useControlledState } from 'react-stately/useControlledState'
import { mergeRefs } from '@/utils/merge-refs'
import { input } from './input.styles'
import type { InputProps } from './input.types'
import { FieldFrame, useCounter } from '@/components/field'
import { Icon } from '@/components/icon'
import { CloseIcon, EyeIcon, EyeOffIcon } from '@/icons'

export const Input = forwardRef<HTMLInputElement, InputProps>((props, forwardedRef) => {
  const {
    variant,
    size,
    radius,
    label,
    description,
    errorMessage,
    hideRequiredMark,
    startContent,
    endContent,
    isClearable,
    showCounter,
    fullWidth,
    className,
    ...restProps
  } = props

  // Owning the value lets clear work uncontrolled and keeps showClear in step with a controlled reset.
  const [value, setValue] = useControlledState(restProps.value, restProps.defaultValue ?? '', restProps.onChange)

  const { counter, counterId, describedBy } = useCounter({
    isShown: showCounter,
    length: value.length,
    maxLength: restProps.maxLength,
    describedBy: restProps['aria-describedby'],
  })

  const isPassword = restProps.type === 'password'
  const [isRevealed, setIsRevealed] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const { inputProps, labelProps, descriptionProps, errorMessageProps, isInvalid } = useTextField(
    {
      ...restProps,
      type: isPassword && isRevealed ? 'text' : restProps.type,
      value,
      onChange: setValue,
      label,
      'aria-describedby': describedBy,
      inputElementType: 'input',
    },
    inputRef,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled || restProps.isReadOnly })
  const { focusProps, isFocused, isFocusVisible } = useFocusRing()
  const { hoverProps: clearHoverProps, isHovered: isClearHovered } = useHover({})

  const showClear = isClearable && value.length > 0 && !restProps.isDisabled && !restProps.isReadOnly

  const handleClear = () => {
    setValue('')
    inputRef.current?.focus()
  }

  const styles = input({ variant, size, radius })

  return (
    <FieldFrame
      label={label}
      description={description}
      errorMessage={errorMessage}
      isInvalid={isInvalid}
      isRequired={restProps.isRequired}
      hideRequiredMark={hideRequiredMark}
      isDisabled={restProps.isDisabled}
      counter={counter}
      counterId={counterId}
      labelProps={labelProps}
      descriptionProps={descriptionProps}
      errorMessageProps={errorMessageProps}
      fullWidth={fullWidth}
      className={className}
    >
      <div
        {...hoverProps}
        className={styles.inputWrapper()}
        data-hover={isHovered}
        data-focused={isFocused}
        data-focus-visible={isFocusVisible}
        data-disabled={restProps.isDisabled}
        data-readonly={restProps.isReadOnly}
        data-invalid={isInvalid}
      >
        {startContent}
        <input
          {...mergeProps(inputProps, focusProps)}
          ref={mergeRefs(inputRef, forwardedRef)}
          className={styles.input()}
        />
        {showClear ? (
          <button
            {...clearHoverProps}
            type="button"
            tabIndex={-1}
            onClick={handleClear}
            className={styles.clearButton()}
            data-hover={isClearHovered}
            aria-label="Clear input"
          >
            <Icon icon={CloseIcon} size={14} />
          </button>
        ) : (
          endContent
        )}
        {isPassword ? (
          <RevealButton
            isRevealed={isRevealed}
            onPress={() => setIsRevealed(!isRevealed)}
            isDisabled={restProps.isDisabled}
            className={styles.revealButton()}
          />
        ) : null}
      </div>
    </FieldFrame>
  )
})

Input.displayName = 'Input'

interface RevealButtonProps {
  isRevealed: boolean
  onPress: () => void
  isDisabled?: boolean
  className: string
}

function RevealButton({ isRevealed, onPress, isDisabled, className }: RevealButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress, isDisabled, 'aria-label': isRevealed ? 'Hide password' : 'Show password' }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={isRevealed ? EyeOffIcon : EyeIcon} />
    </button>
  )
}
