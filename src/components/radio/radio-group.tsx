import { useRadioGroup } from 'react-aria'
import { useRadioGroupState } from 'react-stately'
import { cn } from '@/utils/cn'
import { RadioContext } from './radio-context'
import { radioGroup } from './radio.styles'
import type { RadioGroupProps } from './radio.types'

export function RadioGroup(props: RadioGroupProps) {
  const { children, color = 'primary', size = 'md', className, ...ariaProps } = props

  const state = useRadioGroupState(ariaProps)
  const { radioGroupProps, labelProps, descriptionProps, errorMessageProps } = useRadioGroup(ariaProps, state)

  const styles = radioGroup()

  return (
    <div {...radioGroupProps} className={cn(styles.base(), className)}>
      {ariaProps.label ? (
        <span {...labelProps} className={styles.label()}>
          {ariaProps.label}
        </span>
      ) : null}
      <div className={styles.options()} data-orientation={ariaProps.orientation ?? 'vertical'}>
        <RadioContext.Provider value={{ state, color, size }}>{children}</RadioContext.Provider>
      </div>
      {ariaProps.errorMessage && state.isInvalid ? (
        <span {...errorMessageProps} className={styles.errorMessage()}>
          {ariaProps.errorMessage}
        </span>
      ) : ariaProps.description ? (
        <span {...descriptionProps} className={styles.description()}>
          {ariaProps.description}
        </span>
      ) : null}
    </div>
  )
}
