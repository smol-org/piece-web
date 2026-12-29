import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { mergeProps, useFocusRing, useHover, useKeyboard, useLocale, useMove } from 'react-aria'
import { cn } from '@/utils/cn'
import { splitPane } from './split-pane.styles'
import type { SplitPaneProps } from './split-pane.types'

const keyboardStep = 0.02

// Keeps the drag and its cursor when the pointer gets ahead of the line, also over an iframe in a pane.
const capturePointer = (event: PointerEvent<HTMLElement>) => event.currentTarget.setPointerCapture(event.pointerId)

export function SplitPane(props: SplitPaneProps) {
  const { first, second, orientation = 'horizontal', minFirst = 80, minSecond = 80, className } = props
  const isHorizontal = orientation === 'horizontal'
  const sized = props.secondSize === undefined ? 'first' : 'second'
  const isShare = props.firstSize === undefined && props.secondSize === undefined
  const initial = props.firstSize ?? props.secondSize ?? Math.min(Math.max(props.defaultSplit ?? 0.5, 0), 1)

  // The sized pane's share, or its pixels.
  const [kept, setKept] = useState(initial)
  const [length, setLength] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  // Where the pointer has the line, which can be past where a pane's minimum stops it.
  const position = useRef(0)
  const firstId = useId()
  const { direction } = useLocale()

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    const measure = () => setLength(isHorizontal ? container.clientWidth : container.clientHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [isHorizontal])

  const highest = Math.max(minFirst, length - minSecond)
  const clamp = (size: number) => Math.min(Math.max(size, minFirst), highest)
  const keptPixels = isShare ? kept * length : kept
  const firstPixels = clamp(sized === 'first' ? keptPixels : length - keptPixels)

  const moveTo = (size: number) => {
    if (length === 0) return
    const next = clamp(size)
    if (isShare) setKept(next / length)
    else setKept(sized === 'first' ? next : length - next)
  }

  const { moveProps } = useMove({
    onMoveStart: ({ pointerType }) => {
      position.current = firstPixels
      setIsDragging(pointerType !== 'keyboard')
    },
    onMove: ({ pointerType, deltaX, deltaY }) => {
      const delta = isHorizontal ? (direction === 'rtl' ? -deltaX : deltaX) : deltaY
      position.current += pointerType === 'keyboard' ? delta * length * keyboardStep : delta
      moveTo(position.current)
    },
    onMoveEnd: () => setIsDragging(false),
  })
  const { keyboardProps } = useKeyboard({
    onKeyDown: (event) => {
      if (event.key === 'Home') moveTo(minFirst)
      else if (event.key === 'End') moveTo(highest)
      else return event.continuePropagation()
      event.preventDefault()
    },
  })
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  const styles = splitPane({ orientation })
  const percent = (size: number) => (length > 0 ? Math.round((size / length) * 100) : 0)
  const [ownMin, otherMin] = sized === 'first' ? [minFirst, minSecond] : [minSecond, minFirst]
  // The limits are in CSS too, so a shrinking container never waits for a render.
  const size = `clamp(${ownMin}px, ${isShare ? `${kept * 100}%` : `${kept}px`}, calc(100% - ${otherMin + 1}px))`
  const sizeStyle = isHorizontal ? { width: size } : { height: size }

  return (
    <div ref={containerRef} className={cn(styles.base(), className)}>
      <div id={firstId} className={styles.pane({ isSized: sized === 'first' })} style={sized === 'first' ? sizeStyle : undefined}>
        {first}
      </div>
      <div
        {...mergeProps(moveProps, keyboardProps, hoverProps, focusProps, { onPointerDown: capturePointer })}
        role="separator"
        tabIndex={0}
        aria-label={props['aria-label']}
        // The line's own direction, not the panes'
        aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
        aria-controls={firstId}
        aria-valuenow={percent(firstPixels)}
        aria-valuemin={percent(minFirst)}
        aria-valuemax={percent(highest)}
        className={styles.divider()}
        data-hover={isHovered}
        data-dragging={isDragging}
        data-focus-visible={isFocusVisible}
        onDoubleClick={() => setKept(initial)}
      />
      <div className={styles.pane({ isSized: sized === 'second' })} style={sized === 'second' ? sizeStyle : undefined}>
        {second}
      </div>
    </div>
  )
}
