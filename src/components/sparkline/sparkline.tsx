import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/utils/cn'
import { sparkline } from './sparkline.styles'
import type { SparklineProps } from './sparkline.types'

// The SVG stretches to its box with preserveAspectRatio="none" and a
// non-scaling stroke, so the line stays 2px at any width without measuring.
// Dots, crosshair and tooltip are HTML on top so they don't get stretched.
const viewWidth = 100
const viewHeight = 100

export function Sparkline(props: SparklineProps) {
  const { data, color, height = 40, min, max, showArea = true, formatValue, labels, className } = props
  const styles = sparkline({ color })
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  const [anchor, setAnchor] = useState({ left: 0, top: 0, width: 0 })

  const lo = min ?? Math.min(0, ...data)
  const hi = max ?? Math.max(lo + 1, ...data)
  const count = data.length
  const x = (i: number) => (count <= 1 ? viewWidth : (i / (count - 1)) * viewWidth)
  // Inset 2 units top and bottom so a flat line at the max or min isn't
  // clipped in half by the edge.
  const y = (v: number) =>
    hi > lo ? 2 + (1 - (Math.min(Math.max(v, lo), hi) - lo) / (hi - lo)) * (viewHeight - 4) : viewHeight / 2

  const points = data.map((v, i) => `${x(i)},${y(v)}`)
  const linePath = points.length ? `M${points.join('L')}` : ''
  const areaPath = points.length ? `${linePath}L${x(count - 1)},${viewHeight}L${x(0)},${viewHeight}Z` : ''

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || count === 0) return
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    setHover(Math.round(ratio * (count - 1)))
    setAnchor({ left: rect.left, top: rect.top, width: rect.width })
  }

  // The tooltip is placed on the screen, so it would stay behind
  useEffect(() => {
    if (hover === null) return
    const hide = () => setHover(null)
    window.addEventListener('scroll', hide, { capture: true, passive: true })
    return () => window.removeEventListener('scroll', hide, { capture: true })
  }, [hover])

  const active = hover ?? (count ? count - 1 : null)
  const activeValue = active === null ? undefined : data[active]

  return (
    <div
      ref={ref}
      className={cn(styles.base(), className)}
      style={{ height }}
      role="img"
      aria-label={props['aria-label']}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setHover(null)}
    >
      <svg className={styles.svg()} viewBox={`0 0 ${viewWidth} ${viewHeight}`} preserveAspectRatio="none" aria-hidden="true">
        {showArea && count > 1 ? <path d={areaPath} className={styles.area()} /> : null}
        {count > 1 ? (
          <path
            d={linePath}
            className={styles.line()}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ) : null}
      </svg>
      {hover !== null ? <div className={styles.crosshair()} style={{ left: `${x(hover)}%` }} /> : null}
      {active !== null && activeValue !== undefined ? (
        <div className={styles.dot()} style={{ left: `${x(active)}%`, top: `${y(activeValue)}%` }} />
      ) : null}
      {/* In the body, a scrolling parent would cut it off */}
      {hover !== null && activeValue !== undefined
        ? createPortal(
            <div
              className={styles.tooltip()}
              style={{ left: anchor.left + (x(hover) / viewWidth) * anchor.width, top: anchor.top - 8 }}
            >
              <span className={styles.tooltipValue()}>{formatValue ? formatValue(activeValue, hover) : activeValue}</span>
              {labels?.[hover] ? <span className={styles.tooltipLabel()}>{labels[hover]}</span> : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
