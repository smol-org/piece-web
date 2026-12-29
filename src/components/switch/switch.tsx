import { forwardRef, useId, useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useSwitch, VisuallyHidden } from 'react-aria'
import { useToggleState } from 'react-stately'
import { cn } from '@/utils/cn'
import { mergeRefs } from '@/utils/merge-refs'
import { switchStyles } from './switch.styles'
import type { SwitchProps } from './switch.types'
import { Icon } from '@/components/icon'
import { CheckIcon, CloseIcon } from '@/icons'

export const Switch = forwardRef<HTMLInputElement, SwitchProps>((props, forwardedRef) => {
  const { color, size, description, labelPlacement, className, children, ...restProps } = props

  const state = useToggleState(restProps)
  const inputRef = useRef<HTMLInputElement>(null)
  const labelId = useId()
  const descriptionId = useId()
  const { labelProps, inputProps, isSelected, isDisabled } = useSwitch(
    {
      ...restProps,
      children,
      // Both lines are inside the <label>, so without this the description would be part of the name
      'aria-labelledby': props['aria-labelledby'] ?? (children && description ? labelId : undefined),
      'aria-describedby': [props['aria-describedby'], description ? descriptionId : null].filter(Boolean).join(' ') || undefined,
    },
    state,
    inputRef,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const styles = switchStyles({ color, size, labelPlacement, hasDescription: Boolean(description) })

  return (
    <label
      className={cn(styles.base(), className)}
      data-selected={isSelected}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
      // labelProps keeps a press here from also pressing what's around it, like a table row
      {...mergeProps(labelProps, hoverProps)}
    >
      <VisuallyHidden>
        <input {...mergeProps(inputProps, focusProps)} ref={mergeRefs(inputRef, forwardedRef)} />
      </VisuallyHidden>
      <span className={styles.track()}>
        <span className={styles.thumb()}>
          <Icon icon={isSelected ? CheckIcon : CloseIcon} className={styles.icon()} />
        </span>
      </span>
      {children || description ? (
        <span className={styles.text()}>
          {children ? (
            <span id={labelId} className={styles.label()}>
              {children}
            </span>
          ) : null}
          {description ? (
            <span id={descriptionId} className={styles.description()}>
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  )
})

Switch.displayName = 'Switch'
