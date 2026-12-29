import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Key, RefObject } from 'react'

// Room left next to the selected tab, so the fade doesn't cover it and the next one peeks out.
const margin = 32
// Scrolling a tab into view can stop short by the list's own padding, which isn't worth a fade.
const slack = 6

// Tabs that don't fit scroll sideways. Says which ends have more, and keeps the selected one in view.
export function useTabsOverflow(listRef: RefObject<HTMLElement | null>, selectedKey: Key | null, itemKeys: string) {
  const [overflow, setOverflow] = useState<'start' | 'end' | 'both'>()
  const hasScrolled = useRef(false)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const update = () => {
      const isPastStart = list.scrollLeft > slack
      const hasMore = list.scrollLeft < list.scrollWidth - list.clientWidth - slack
      setOverflow(isPastStart && hasMore ? 'both' : isPastStart ? 'start' : hasMore ? 'end' : undefined)
    }
    // A mouse wheel only goes up and down, and there's no scrollbar to drag.
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const before = list.scrollLeft
      list.scrollLeft += event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 16 : event.deltaY
      if (list.scrollLeft !== before) event.preventDefault()
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(list)
    for (const item of list.children) observer.observe(item)
    list.addEventListener('scroll', update, { passive: true })
    list.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', update)
      list.removeEventListener('wheel', onWheel)
    }
  }, [listRef, itemKeys])

  useEffect(() => {
    const list = listRef.current
    const tab = list?.querySelector<HTMLElement>('[role="tab"][data-selected="true"]')
    if (!list || !tab) return
    const start = tab.offsetLeft - margin
    const end = tab.offsetLeft + tab.offsetWidth + margin
    const left = start < list.scrollLeft ? start : end > list.scrollLeft + list.clientWidth ? end - list.clientWidth : null
    const isInstant = !hasScrolled.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (left !== null) list.scrollTo({ left, behavior: isInstant ? 'instant' : 'smooth' })
    hasScrolled.current = true
  }, [listRef, selectedKey, itemKeys])

  return overflow
}
