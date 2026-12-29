import { useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import type { AriaButtonProps } from 'react-aria'
import { Icon } from '@/components/icon'
import { CloseIcon } from '@/icons'
import { listbox } from './listbox.styles'

interface ClearButtonProps extends Pick<AriaButtonProps, 'onPress' | 'excludeFromTabOrder' | 'preventFocusOnPress'> {
  // Keeps its space, so a field sized by its content doesn't jump.
  isHidden?: boolean
}

export function ClearButton({ isHidden, ...props }: ClearButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ ...props, 'aria-label': 'Clear selection' }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={listbox().clearButton()}
      data-hidden={isHidden}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={CloseIcon} size={14} />
    </button>
  )
}
