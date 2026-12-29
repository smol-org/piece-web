import { useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useTab } from 'react-aria'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import type { Node, TabListState } from 'react-stately'
import { Icon } from '@/components/icon'
import { CloseIcon } from '@/icons'
import type { tabs } from './tabs.styles'
import type { TabItem } from './tabs.types'

interface TabsTabProps {
  node: Node<TabItem>
  state: TabListState<TabItem>
  styles: ReturnType<typeof tabs>
  onClose?: () => void
}

export function TabsTab({ node, state, styles, onClose }: TabsTabProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { tabProps, isSelected, isDisabled } = useTab({ key: node.key }, state, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const isClosable = onClose !== undefined && !isDisabled
  const closeProps = {
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== 'Delete' || !isClosable) return
      event.preventDefault()
      onClose()
    },
    onAuxClick: (event: MouseEvent) => {
      if (event.button === 1 && isClosable) onClose()
    },
    // Otherwise the middle button starts autoscroll on Windows
    onMouseDown: (event: MouseEvent) => {
      if (event.button === 1 && isClosable) event.preventDefault()
    },
  }

  return (
    <div
      {...mergeProps(tabProps, hoverProps, focusProps, closeProps)}
      ref={ref}
      className={styles.tab()}
      aria-keyshortcuts={isClosable ? 'Delete' : undefined}
      data-selected={isSelected}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
    >
      {node.rendered}
      {onClose ? <TabClose onClose={onClose} className={styles.close()} /> : null}
    </div>
  )
}

// A tab can't hold a real button, so this is for the pointer only and the Delete key is the other way.
function TabClose({ onClose, className }: { onClose: () => void; className: string }) {
  const { hoverProps, isHovered } = useHover({})
  // Keeps the press from selecting the tab on its way out
  const stop = (event: PointerEvent | MouseEvent) => event.stopPropagation()

  return (
    <span
      {...mergeProps(hoverProps, {
        onPointerDown: stop,
        onPointerUp: stop,
        onMouseDown: (event: MouseEvent) => {
          event.stopPropagation()
          event.preventDefault()
        },
        onClick: (event: MouseEvent) => {
          event.stopPropagation()
          onClose()
        },
      })}
      className={className}
      data-hover={isHovered}
      aria-hidden="true"
    >
      <Icon icon={CloseIcon} size={12} />
    </span>
  )
}
