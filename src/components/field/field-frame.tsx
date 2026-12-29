import { cn } from '@/utils/cn'
import { field } from './field.styles'
import type { FieldFrameProps } from './field.types'

// The label above a control and the helper text under it. Input, Select and the other form
// components bring their own aria props, Field makes them for a custom control.
export function FieldFrame(props: FieldFrameProps) {
  const { label, description, errorMessage, counter, isInvalid, isRequired, hideRequiredMark, isDisabled, fullWidth, className, children } = props
  const Label = props.labelElement ?? 'label'
  const styles = field({ fullWidth })

  const helper =
    errorMessage && isInvalid ? (
      <span {...props.errorMessageProps} className={styles.errorMessage()}>
        {errorMessage}
      </span>
    ) : description ? (
      <span {...props.descriptionProps} className={styles.description()}>
        {description}
      </span>
    ) : null

  return (
    <div className={cn(styles.base(), className)} data-disabled={isDisabled}>
      {label ? (
        <Label {...props.labelProps} className={styles.label()}>
          {label}
          {isRequired && !hideRequiredMark ? (
            <span className={styles.required()} aria-hidden="true">
              *
            </span>
          ) : null}
        </Label>
      ) : null}
      {children}
      {counter ? (
        <div className={styles.helperRow()}>
          {helper}
          <span id={props.counterId} className={styles.counter()}>
            {counter}
          </span>
        </div>
      ) : (
        helper
      )}
    </div>
  )
}
