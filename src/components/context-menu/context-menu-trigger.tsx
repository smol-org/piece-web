import { cloneElement } from 'react'
import type { MouseEvent } from 'react'
import { mergeProps } from 'react-aria'
import { useContextMenuContext } from './context-menu-context'
import type { ContextMenuTriggerProps } from './context-menu.types'

export function ContextMenuTrigger({ children }: ContextMenuTriggerProps) {
  const { isOpen, open } = useContextMenuContext()

  const onContextMenu = (event: MouseEvent<HTMLElement>) => {
    const { currentTarget: trigger, target, clientX, clientY } = event
    // A trigger further in already took it
    if (event.defaultPrevented) return
    // React also sends events up from portals, like a dropdown opened from a row
    if (!(target instanceof Element) || !trigger.contains(target)) return
    // Text fields keep the browser's own menu, for paste and spelling
    if (target.closest('input, textarea, [contenteditable]')) return

    event.preventDefault()
    // Chrome sends button -1 for the menu key and Shift+F10, others an empty pointer type
    const { nativeEvent } = event
    const isKeyboard = event.button === -1 || (nativeEvent instanceof PointerEvent && nativeEvent.pointerType === '')
    const rect = isKeyboard ? target.getBoundingClientRect() : new DOMRect(clientX, clientY, 0, 0)
    open(trigger, rect, isKeyboard ? 'first' : null)
  }

  return cloneElement(children, { ...mergeProps(children.props, { onContextMenu }), 'data-open': isOpen } as typeof children.props)
}
