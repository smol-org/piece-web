import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { mergeProps, useFocusWithin, useHover, useToastRegion } from 'react-aria'
import type { ToastState } from 'react-stately'
import { cn } from '@/utils/cn'
import { addToast, dismissToast, getEntries, pauseAll, resumeAll, subscribe } from './toast-store'
import type { ToastEntry } from './toast-store'
import { ToastItem } from './toast'
import { toast } from './toast.styles'
import type { ToastContent, ToastProviderProps } from './toast.types'

// Older ones past this wait out of sight, they were on top when they arrived.
const maxShown = 5
const gap = 12
// The closed pile: how many cards show, how far each peeks out, and how much narrower it gets.
const pileDepth = 3
const pilePeek = 10
const pileShrink = 0.07
// How far a toast travels as it comes and goes: 0.5rem.
const travel = 8

export function ToastProvider(props: ToastProviderProps) {
  const entries = useSyncExternalStore(subscribe, getEntries, getEntries)

  // Mounted only while there's something to show, so a hover that ended with the last toast is forgotten
  // In the body, since an open modal makes the app around this one inert
  return entries.length > 0 ? createPortal(<ToastRegion {...props} entries={entries} />, document.body) : null
}

function ToastRegion({ entries, placement = 'bottom-end', className }: ToastProviderProps & { entries: readonly ToastEntry[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const pile = useMemo(() => [...entries].sort((a, b) => b.rank - a.rank), [entries])
  const shown = useMemo(() => pile.filter((entry) => !entry.isLeaving).slice(0, maxShown), [pile])
  const state = useMemo<ToastState<ToastContent>>(
    () => ({
      // In DOM order, which useToastRegion counts on to move focus
      visibleToasts: entries.filter((entry) => shown.includes(entry)),
      add: (content, options) => addToast(content, options),
      close: dismissToast,
      pauseAll,
      resumeAll,
    }),
    [entries, shown],
  )
  const { regionProps } = useToastRegion({}, state, ref)
  useEffect(() => resumeAll, [])

  const { hoverProps, isHovered } = useHover({})
  // A mouse press focuses the toast too, which would leave the pile open after the pointer is gone
  const isMousePress = useRef(false)
  const [hasFocus, setHasFocus] = useState(false)
  const { focusWithinProps } = useFocusWithin({
    onFocusWithin: () => setHasFocus(!isMousePress.current),
    onBlurWithin: () => setHasFocus(false),
  })
  const isOpen = isHovered || hasFocus

  const [heights, setHeights] = useState<Readonly<Record<string, number>>>({})
  const onHeight = useCallback((key: string, height: number) => {
    setHeights((current) => (current[key] === height ? current : { ...current, [key]: height }))
  }, [])

  const edge = placement.startsWith('top') ? 'top' : 'bottom'
  const away = edge === 'top' ? 1 : -1
  const frontKey = shown[0]?.key
  const frontHeight = frontKey === undefined ? 0 : (heights[frontKey] ?? 0)

  let above = 0
  let index = 0
  const places = new Map<string, { isCovered: boolean; style: CSSProperties }>()
  for (const [order, entry] of pile.entries()) {
    if (index >= maxShown) break
    const height = heights[entry.key]
    const isCovered = !isOpen && index > 0
    const y = away * (isOpen ? above : Math.min(index, pileDepth - 1) * pilePeek)
    const style: CSSProperties & Record<`--toast-${string}`, string | number> = {
      '--toast-y': `${y}px`,
      '--toast-away': `${y - away * travel}px`,
      '--toast-scale': isCovered ? 1 - index * pileShrink : 1,
      '--toast-opacity': !isCovered ? 1 : index < pileDepth ? 1 - index * 0.25 : 0,
      height: isCovered ? frontHeight : height,
      zIndex: pile.length - order,
    }
    if (!entry.isLeaving) {
      above += (height ?? 0) + gap
      index += 1
    }
    places.set(entry.key, { isCovered, style })
  }

  // Covers the gaps too, so moving between two toasts doesn't close the pile
  const regionHeight = isOpen ? above - gap : frontHeight + Math.min(shown.length - 1, pileDepth - 1) * pilePeek

  return (
    <div
      {...mergeProps(regionProps, hoverProps, focusWithinProps, {
        onPointerDownCapture: (event: PointerEvent) => {
          isMousePress.current = event.pointerType === 'mouse'
          // Focus moves before this runs
          setTimeout(() => {
            isMousePress.current = false
          })
        },
      })}
      ref={ref}
      className={cn(toast({ placement }).region(), className)}
      style={{ height: Math.max(regionHeight, 0) }}
      data-open={isOpen}
    >
      {entries.map((entry) => {
        const place = places.get(entry.key)
        return place ? <ToastItem key={entry.key} entry={entry} state={state} edge={edge} onHeight={onHeight} {...place} /> : null
      })}
    </div>
  )
}
