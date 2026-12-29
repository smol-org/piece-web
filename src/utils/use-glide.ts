import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { Key, RefObject } from 'react'

interface Spot {
  left: number
  top: number
  width: number
  height: number
}

const isSame = (a: Spot | null, b: Spot | null) =>
  a === b || (a !== null && b !== null && a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height)

// Where the selected item sits in a list, for one shared highlight that glides between items.
// The list needs `relative`, and the selected item `data-selected="true"`. Pair with
// `glideMotion` from styles/motion.ts.
export function useGlide(listRef: RefObject<HTMLElement | null>, selectedKey: Key | null | undefined, itemKeys: string) {
  const [glide, setGlide] = useState<{ spot: Spot | null; isGliding: boolean }>({ spot: null, isGliding: false })
  const lastKey = useRef(selectedKey)

  const measure = useCallback(
    (hasMoved: boolean) => {
      const item = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]')
      const spot = item
        ? { left: item.offsetLeft, top: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight }
        : null
      setGlide((current) => (isSame(current.spot, spot) ? current : { spot, isGliding: hasMoved && current.spot !== null }))
    },
    [listRef],
  )

  // Every render, since a changed label can move the selected item too.
  useLayoutEffect(() => {
    measure(lastKey.current !== selectedKey)
    lastKey.current = selectedKey
  })

  // Resizes and late fonts move the highlight without a render. It jumps then, gliding would lag behind.
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const observer = new ResizeObserver(() => measure(false))
    observer.observe(list)
    for (const item of list.children) observer.observe(item)
    return () => observer.disconnect()
  }, [listRef, measure, itemKeys])

  return glide.spot ? { style: glide.spot, 'data-gliding': glide.isGliding } : null
}
