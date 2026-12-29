import { useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import { cn } from '@/utils/cn'
import { alert } from './alert.styles'
import type { AlertProps } from './alert.types'
import { colorIcons, Icon, IconSlot } from '@/components/icon'
import { CloseIcon } from '@/icons'

export function Alert(props: AlertProps) {
  const { title, description, variant, color = 'default', icon = colorIcons[color], endContent, onClose, role, className } = props

  const styles = alert({ variant, color })

  return (
    <div role={role} className={cn(styles.base(), className)}>
      {icon ? (
        <span className={styles.icon()} aria-hidden="true">
          <IconSlot icon={icon} size={18} />
        </span>
      ) : null}
      <div className={styles.content()}>
        <p className={styles.title()}>{title}</p>
        {description ? <p className={styles.description()}>{description}</p> : null}
      </div>
      {onClose ? <AlertCloseButton onClose={onClose} styles={styles} /> : endContent}
    </div>
  )
}

function AlertCloseButton({ onClose, styles }: { onClose: () => void; styles: ReturnType<typeof alert> }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress: onClose, 'aria-label': 'Dismiss' }, ref)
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
      <Icon icon={CloseIcon} />
    </button>
  )
}
