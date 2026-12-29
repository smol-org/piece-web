import { forwardRef, useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useLink } from 'react-aria'
import { cn } from '@/utils/cn'
import { mergeRefs } from '@/utils/merge-refs'
import { link } from './link.styles'
import type { LinkProps } from './link.types'

export const Link = forwardRef<HTMLAnchorElement, LinkProps>((props, forwardedRef) => {
  const { children, size, underline, isDisabled, className, ...restProps } = props

  const ref = useRef<HTMLAnchorElement>(null)
  const { linkProps, isPressed } = useLink({ ...restProps, isDisabled }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <a
      {...mergeProps(linkProps, hoverProps, focusProps)}
      ref={mergeRefs(ref, forwardedRef)}
      className={cn(link({ size, underline }), className)}
      data-hover={isHovered}
      data-pressed={isPressed}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
    >
      {children}
    </a>
  )
})

Link.displayName = 'Link'
