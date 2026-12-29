import { useEffect, useRef } from 'react'
import { mergeProps, Overlay, useOverlayPosition, useTooltip, useTooltipTrigger } from 'react-aria'
import { useTooltipTriggerState } from 'react-stately'
import type { TooltipTriggerState } from 'react-stately'
import type { FocusEvent, HTMLAttributes, ReactNode, RefObject } from 'react'
import type { Placement } from 'react-aria'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { tooltip } from './tooltip.styles'
import type { TooltipProps } from './tooltip.types'

// For a component that puts triggerProps on its own element, which keeps a wrapper out of the layout.
export function useOwnTooltip(
  props: Omit<TooltipProps, 'children'>,
  triggerRef: RefObject<HTMLElement | null>,
): { triggerProps: HTMLAttributes<HTMLElement>; bubble: ReactNode; state: TooltipTriggerState } {
  const { content, placement = 'top', delay, closeDelay, isDisabled, className } = props

  const state = useTooltipTriggerState({ delay, closeDelay, isDisabled })
  const { triggerProps, tooltipProps } = useTooltipTrigger({ isDisabled }, state, triggerRef)
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  const bubble = isMounted ? (
    <TooltipBubble
      state={state}
      triggerRef={triggerRef}
      tooltipProps={tooltipProps}
      placement={placement}
      isExiting={isExiting}
      className={className}
    >
      {content}
    </TooltipBubble>
  ) : null
  return { triggerProps, bubble, state }
}

export function Tooltip({ children, ...props }: TooltipProps) {
  const triggerRef = useRef<HTMLElement>(null)
  const { triggerProps, bubble, state } = useOwnTooltip(props, triggerRef)
  const { 'aria-describedby': tooltipId, ...wrapperProps } = triggerProps

  // Screen readers skip a description on a plain span, so it goes on the control inside.
  useEffect(() => {
    const control = triggerRef.current?.querySelector('a[href], button, input, textarea, [tabindex]')
    if (!tooltipId || !control) return

    const previous = control.getAttribute('aria-describedby')
    control.setAttribute('aria-describedby', previous ? `${previous} ${tooltipId}` : tooltipId)
    return () => {
      if (previous) control.setAttribute('aria-describedby', previous)
      else control.removeAttribute('aria-describedby')
    }
  }, [tooltipId])

  // react-aria's own handlers ignore focus that bubbles up from the control.
  const onFocus = (event: FocusEvent) => {
    if (!props.isDisabled && event.target.matches(':focus-visible')) state.open(true)
  }

  return (
    <>
      {/* A wrapper span, not cloneElement: useButton only forwards recognized
         aria props, so it drops raw handlers like onPointerEnter. */}
      <span ref={triggerRef} {...wrapperProps} onFocus={onFocus} onBlur={() => state.close(true)} className="inline-block">
        {children}
      </span>
      {bubble}
    </>
  )
}

interface TooltipBubbleProps {
  state: TooltipTriggerState
  triggerRef: RefObject<HTMLElement | null>
  tooltipProps: Parameters<typeof useTooltip>[0]
  placement: Placement
  isExiting: boolean
  className?: string
  children: ReactNode
}

function TooltipBubble({ state, triggerRef, tooltipProps, placement, isExiting, className, children }: TooltipBubbleProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const { tooltipProps: ariaTooltipProps } = useTooltip(tooltipProps, state)
  const { overlayProps: positionProps, placement: actualPlacement } = useOverlayPosition({
    targetRef: triggerRef,
    overlayRef,
    placement,
    offset: 8,
    isOpen: state.isOpen,
  })

  return (
    <Overlay>
      <div
        {...mergeProps(ariaTooltipProps, positionProps)}
        ref={overlayRef}
        className={cn(tooltip(), className)}
        data-placement={actualPlacement}
        data-exiting={isExiting}
      >
        {children}
      </div>
    </Overlay>
  )
}
