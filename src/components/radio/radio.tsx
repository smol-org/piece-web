import { forwardRef, useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useRadio, VisuallyHidden } from 'react-aria'
import { cn } from '@/utils/cn'
import { mergeRefs } from '@/utils/merge-refs'
import { useRadioContext } from './radio-context'
import { radio } from './radio.styles'
import type { RadioProps } from './radio.types'

export const Radio = forwardRef<HTMLInputElement, RadioProps>((props, forwardedRef) => {
  const { children, className, ...ariaProps } = props
  const { state, color, size } = useRadioContext()

  const inputRef = useRef<HTMLInputElement>(null)
  const { inputProps, isSelected, isDisabled } = useRadio({ ...ariaProps, children }, state, inputRef)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const styles = radio({ color, size })

  return (
    <label
      className={cn(styles.base(), className)}
      data-selected={isSelected}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
      data-invalid={state.isInvalid}
      {...hoverProps}
    >
      <VisuallyHidden>
        <input {...mergeProps(inputProps, focusProps)} ref={mergeRefs(inputRef, forwardedRef)} />
      </VisuallyHidden>
      <span className={styles.circle()}>
        <span className={styles.dot()} />
      </span>
      {children ? <span className={styles.label()}>{children}</span> : null}
    </label>
  )
})

Radio.displayName = 'Radio'
