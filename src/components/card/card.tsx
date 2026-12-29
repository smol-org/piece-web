import { forwardRef, useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { mergeRefs } from '@/utils/merge-refs'
import { card } from './card.styles'
import type { CardProps } from './card.types'

export const Card = forwardRef<HTMLDivElement, CardProps>((props, forwardedRef) => {
  const { children, shadow, isPressable = false, isDisabled = false, className, ...pressEvents } = props

  const domRef = useRef<HTMLDivElement>(null)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps, isPressed } = useButton(
    { ...mergeProps(pressEvents, { onPressStart }), elementType: 'div', isDisabled: isDisabled || !isPressable },
    domRef,
  )

  const styles = card({ shadow, isPressable })
  const interactionProps = isPressable ? mergeProps(buttonProps, hoverProps, focusProps) : hoverProps

  return (
    <div
      {...interactionProps}
      ref={mergeRefs(domRef, forwardedRef)}
      className={cn(styles.base(), className)}
      data-hover={isHovered}
      data-pressed={isPressable && isPressed}
      data-pop={isPressable ? pop : undefined}
      data-focus-visible={isPressable && isFocusVisible}
      data-disabled={isDisabled}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'
