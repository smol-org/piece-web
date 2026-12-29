import { forwardRef, useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, useLocale, useNumberField } from 'react-aria'
import type { AriaButtonProps } from 'react-aria'
import { useNumberFieldState } from 'react-stately'
import { mergeRefs } from '@/utils/merge-refs'
import { numberInput } from './number-input.styles'
import type { NumberInputProps } from './number-input.types'
import { FieldFrame } from '@/components/field'
import { Icon } from '@/components/icon'
import type { IconData } from '@/components/icon'
import { MinusIcon, PlusIcon } from '@/icons'

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>((props, forwardedRef) => {
  const { variant, size, label, description, errorMessage, hideRequiredMark, fullWidth, className, ...restProps } = props

  const { locale } = useLocale()
  const state = useNumberFieldState({ ...restProps, locale })

  const inputRef = useRef<HTMLInputElement>(null)

  const {
    labelProps,
    groupProps,
    inputProps,
    incrementButtonProps,
    decrementButtonProps,
    descriptionProps,
    errorMessageProps,
    isInvalid,
  } = useNumberField({ ...restProps, label }, state, inputRef)

  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled || restProps.isReadOnly })
  const { focusProps, isFocused, isFocusVisible } = useFocusRing()

  const styles = numberInput({ variant, size })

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
        {...mergeProps(groupProps, hoverProps)}
        className={styles.inputWrapper()}
        data-hover={isHovered}
        data-focused={isFocused}
        data-focus-visible={isFocusVisible}
        data-disabled={restProps.isDisabled}
        data-readonly={restProps.isReadOnly}
        data-invalid={isInvalid}
      >
        <StepButton {...decrementButtonProps} icon={MinusIcon} className={styles.stepButton()} />
        <input
          {...mergeProps(inputProps, focusProps)}
          ref={mergeRefs(inputRef, forwardedRef)}
          className={styles.input()}
        />
        <StepButton {...incrementButtonProps} icon={PlusIcon} className={styles.stepButton()} />
      </div>
    </FieldFrame>
  )
})

NumberInput.displayName = 'NumberInput'

interface StepButtonProps extends AriaButtonProps {
  icon: IconData
  className: string
}

// Kept out of the tab order by react-aria, the arrow keys do the same in the field.
function StepButton({ icon, className, ...ariaProps }: StepButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton(ariaProps, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled: ariaProps.isDisabled })

  return (
    <button
      {...mergeProps(buttonProps, hoverProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-disabled={ariaProps.isDisabled}
    >
      <Icon icon={icon} />
    </button>
  )
}
