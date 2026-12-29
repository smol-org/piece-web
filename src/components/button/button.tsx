import { forwardRef, useRef } from 'react'
import type { MouseEvent, ReactNode, RefObject } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, useLink } from 'react-aria'
import type { AriaButtonProps, AriaLinkOptions } from 'react-aria'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { mergeRefs } from '@/utils/merge-refs'
import { Spinner } from '@/components/spinner'
import { button } from './button.styles'
import type { ButtonProps } from './button.types'

type ButtonElement = HTMLButtonElement | HTMLAnchorElement

// What a loading button drops. It isn't disabled, since that would lose its focus, and in a modal
// Escape would go nowhere.
const noPress = {
  onPress: undefined,
  onPressStart: undefined,
  onPressEnd: undefined,
  onPressUp: undefined,
  onPressChange: undefined,
  onClick: undefined,
  onKeyDown: undefined,
  onKeyUp: undefined,
}

const loadingProps = {
  'aria-disabled': true,
  // Stops a submit, a link, and Enter in a field of the same form.
  onClickCapture: (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
  },
}

interface PressableProps<T> {
  ariaProps: T
  domRef: RefObject<ButtonElement | null>
  children: (elementProps: object, isPressed: boolean) => ReactNode
}

function PressableButton({ ariaProps, domRef, children }: PressableProps<AriaButtonProps>) {
  const { buttonProps, isPressed } = useButton(ariaProps, domRef)
  return children(buttonProps, isPressed)
}

// useButton also takes an href, but it calls the <a> a button and skips the app's router.
function PressableLink({ ariaProps, domRef, children }: PressableProps<AriaLinkOptions>) {
  const { linkProps, isPressed } = useLink(ariaProps, domRef)
  return children(linkProps, isPressed)
}

export const Button = forwardRef<ButtonElement, ButtonProps>((props, forwardedRef) => {
  const {
    variant,
    color,
    size = 'md',
    radius,
    fullWidth,
    isIconOnly = false,
    isDisabled = false,
    isLoading = false,
    loadingPlacement = 'start',
    spinnerVariant,
    startContent,
    endContent,
    href,
    className,
    children,
    ...restProps
  } = props

  const domRef = useRef<ButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { hoverProps, isHovered } = useHover({ isDisabled: isDisabled || isLoading })
  const { focusProps, isFocusVisible } = useFocusRing()

  const ariaProps = {
    ...mergeProps(restProps, { onPressStart }),
    ...(isLoading ? noPress : null),
    isDisabled,
  }
  const spinner = <Spinner variant={spinnerVariant} size={size} />

  const renderElement = (elementProps: object, isPressed: boolean) => {
    const Element = href ? 'a' : 'button'
    return (
      <Element
        {...mergeProps(elementProps, hoverProps, focusProps, isLoading ? loadingProps : {})}
        ref={mergeRefs(domRef, forwardedRef)}
        className={cn(button({ variant, color, size, radius, fullWidth, isIconOnly }), className)}
        data-hover={isHovered}
        data-pressed={isPressed && !isLoading}
        data-pop={pop}
        data-focus-visible={isFocusVisible}
        data-disabled={isDisabled}
        data-loading={isLoading}
      >
        {isIconOnly ? (
          isLoading ? (
            spinner
          ) : (
            children
          )
        ) : (
          <>
            {isLoading && loadingPlacement === 'start' ? spinner : startContent}
            {children}
            {isLoading && loadingPlacement === 'end' ? spinner : endContent}
          </>
        )}
      </Element>
    )
  }

  return href ? (
    <PressableLink ariaProps={{ ...ariaProps, href, elementType: 'a' }} domRef={domRef}>
      {renderElement}
    </PressableLink>
  ) : (
    <PressableButton ariaProps={ariaProps} domRef={domRef}>
      {renderElement}
    </PressableButton>
  )
})

Button.displayName = 'Button'
