import { useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, VisuallyHidden } from 'react-aria'
import { cn } from '@/utils/cn'
import { chip } from './chip.styles'
import type { ChipProps } from './chip.types'
import { Icon } from '@/components/icon'
import { CloseIcon } from '@/icons'

export function Chip(props: ChipProps) {
  const { children, variant, color, size, hasDot, isPulsing, startContent, endContent, onClose, closeButtonProps, className } = props
  const ariaLabel = props['aria-label']

  const styles = chip({ variant, color, size })

  return (
    <span className={cn(styles.base(), className)}>
      {/* aria-label on a plain span is ignored by screen readers, so the label is real hidden text. */}
      {ariaLabel ? <VisuallyHidden>{ariaLabel}</VisuallyHidden> : null}
      {hasDot || isPulsing ? <span className={styles.dot()} data-pulsing={isPulsing} aria-hidden="true" /> : null}
      {startContent}
      <span className={styles.content()} aria-hidden={ariaLabel ? true : undefined}>
        {children}
      </span>
      {onClose ? <ChipCloseButton onClose={onClose} closeButtonProps={closeButtonProps} styles={styles} /> : endContent}
    </span>
  )
}

interface ChipCloseButtonProps extends Pick<ChipProps, 'closeButtonProps'> {
  onClose: () => void
  styles: ReturnType<typeof chip>
}

function ChipCloseButton({ onClose, closeButtonProps, styles }: ChipCloseButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ 'aria-label': 'Remove', ...closeButtonProps, onPress: onClose }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.closeButton()}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={CloseIcon} size={12} />
    </button>
  )
}
