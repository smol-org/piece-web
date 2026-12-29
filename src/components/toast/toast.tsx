import { useLayoutEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, useToast } from 'react-aria'
import type { ToastState } from 'react-stately'
import { Button } from '@/components/button'
import { colorIcons, Icon, IconSlot } from '@/components/icon'
import { Spinner } from '@/components/spinner'
import { CloseIcon } from '@/icons'
import type { ToastEntry } from './toast-store'
import { toast } from './toast.styles'
import type { ToastContent } from './toast.types'

interface ToastItemProps {
  entry: ToastEntry
  state: ToastState<ToastContent>
  edge: 'top' | 'bottom'
  // Under another one in the closed pile, where only its edge shows.
  isCovered: boolean
  onHeight: (key: string, height: number) => void
  style: CSSProperties
}

export function ToastItem({ entry, state, edge, isCovered, onHeight, style }: ToastItemProps) {
  const { key, content, isLeaving } = entry
  const ref = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const { toastProps, contentProps, titleProps, descriptionProps, closeButtonProps } = useToast({ toast: entry }, state, ref)
  const { focusProps, isFocusVisible } = useFocusRing()

  // The row's own height, the card around it is stretched or cut to fit the pile
  useLayoutEffect(() => {
    const row = rowRef.current
    if (!row) return
    const borders = 2
    const measure = () => onHeight(key, row.offsetHeight + borders)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(row)
    return () => observer.disconnect()
  }, [key, onHeight])

  const color = content.color ?? (content.isLoading ? 'primary' : 'default')
  const icon = content.icon === undefined ? colorIcons[color] : content.icon
  const styles = toast({ color, edge })

  return (
    <div
      {...(isLeaving ? { inert: true, 'aria-hidden': true } : mergeProps(toastProps, focusProps))}
      ref={ref}
      className={styles.base()}
      style={style}
      data-exiting={isLeaving}
      data-focus-visible={isFocusVisible}
    >
      <div ref={rowRef} className={styles.row()} data-covered={isCovered}>
        {content.isLoading || icon !== null ? (
          <span className={styles.icon()} aria-hidden="true">
            {content.isLoading ? <Spinner /> : <IconSlot icon={icon} size={18} />}
          </span>
        ) : null}
        <div {...contentProps} className={styles.content()}>
          <div {...titleProps} className={styles.title()}>
            {content.title}
          </div>
          {content.description ? (
            <div {...descriptionProps} className={styles.description()}>
              {content.description}
            </div>
          ) : null}
        </div>
        {content.action ? (
          <Button
            size="sm"
            variant="faded"
            color="default"
            onPress={() => {
              content.action?.onPress()
              state.close(key)
            }}
          >
            {content.action.label}
          </Button>
        ) : null}
        <CloseButton {...closeButtonProps} className={styles.closeButton()} />
      </div>
    </div>
  )
}

function CloseButton({ className, ...props }: ReturnType<typeof useToast>['closeButtonProps'] & { className: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton(props, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={CloseIcon} />
    </button>
  )
}
