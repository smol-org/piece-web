import { forwardRef, useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useTextField } from 'react-aria'
import { useControlledState } from 'react-stately/useControlledState'
import { mergeRefs } from '@/utils/merge-refs'
import { textarea } from './textarea.styles'
import type { TextareaProps } from './textarea.types'
import { FieldFrame, useCounter } from '@/components/field'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>((props, forwardedRef) => {
  const { variant, radius, label, description, errorMessage, hideRequiredMark, showCounter, fullWidth, className, ...restProps } = props

  const [value, setValue] = useControlledState(restProps.value, restProps.defaultValue ?? '', restProps.onChange)
  const { counter, counterId, describedBy } = useCounter({
    isShown: showCounter,
    length: value.length,
    maxLength: restProps.maxLength,
    describedBy: restProps['aria-describedby'],
  })

  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { inputProps, labelProps, descriptionProps, errorMessageProps, isInvalid } = useTextField(
    { ...restProps, value, onChange: setValue, label, 'aria-describedby': describedBy, inputElementType: 'textarea' },
    inputRef,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled: restProps.isDisabled || restProps.isReadOnly })
  const { focusProps, isFocused, isFocusVisible } = useFocusRing()

  const styles = textarea({ variant, radius })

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
        <textarea
          {...mergeProps(inputProps, focusProps)}
          ref={mergeRefs(inputRef, forwardedRef)}
          className={styles.input()}
        />
      </div>
    </FieldFrame>
  )
})

Textarea.displayName = 'Textarea'
