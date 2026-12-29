import { useField, useId } from 'react-aria'
import { FieldFrame } from './field-frame'
import type { FieldProps } from './field.types'

export function Field(props: FieldProps) {
  const { children, isInvalid = Boolean(props.errorMessage), ...frameProps } = props
  const { label, description, errorMessage, counter } = props
  const counterId = useId()
  const { labelProps, fieldProps, descriptionProps, errorMessageProps } = useField({
    label,
    description,
    errorMessage,
    isInvalid,
    'aria-describedby': counter ? counterId : undefined,
  })

  return (
    <FieldFrame
      {...frameProps}
      isInvalid={isInvalid}
      counterId={counterId}
      labelProps={labelProps}
      descriptionProps={descriptionProps}
      errorMessageProps={errorMessageProps}
    >
      {children(fieldProps)}
    </FieldFrame>
  )
}
