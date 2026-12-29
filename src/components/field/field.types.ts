import type { HTMLAttributes, ReactNode } from 'react'

interface FieldSharedProps {
  label?: ReactNode
  description?: ReactNode
  // Takes the description's place while the field is invalid.
  errorMessage?: ReactNode
  // Marks the label. The control still has to say it's required itself.
  isRequired?: boolean
  // For a form where every field is required anyway, like a sign in page.
  hideRequiredMark?: boolean
  isDisabled?: boolean
  // Small text at the end of the helper row, like "120 / 500".
  counter?: ReactNode
  fullWidth?: boolean
  className?: string
}

// The id and aria attributes that tie a control to its label and helper text.
export type FieldControlProps = Pick<HTMLAttributes<HTMLElement>, 'id' | 'aria-labelledby' | 'aria-describedby'>

export interface FieldProps extends FieldSharedProps {
  label: ReactNode
  // Defaults to whether there is an errorMessage.
  isInvalid?: boolean
  // Spread the props on the element that takes focus, or on a role="group" around several.
  children: (controlProps: FieldControlProps) => ReactNode
}

export interface FieldFrameProps extends FieldSharedProps {
  isInvalid: boolean
  // For controls a <label> can't point at, like a group of date segments.
  labelElement?: 'label' | 'span'
  labelProps: HTMLAttributes<HTMLElement>
  descriptionProps: HTMLAttributes<HTMLElement>
  errorMessageProps: HTMLAttributes<HTMLElement>
  counterId?: string
  children: ReactNode
}
