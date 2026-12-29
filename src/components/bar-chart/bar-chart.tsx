import { useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/utils/cn'
import { barChart } from './bar-chart.styles'
import { axisIndexes, clampToPlot, defaultTicks, lineMask, roundTop, textWidth, valueHeight, valueLabels } from './bar-chart-layout'
import type { BarChartProps } from './bar-chart.types'

export function BarChart(props: BarChartProps) {
  const { data, labels, color, height = 120, max, formatTick = String, formatValue, className } = props
  const [hover, setHover] = useState<number | null>(null)
  const plotRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  // How many labels fit depends on the width, which only the browser knows.
  useLayoutEffect(() => {
    const plot = plotRef.current
    if (!plot) return
    setWidth(plot.clientWidth)
    const observer = new ResizeObserver(() => setWidth(plot.clientWidth))
    observer.observe(plot)
    return () => observer.disconnect()
  }, [])

  // The value above the highest bar has to fit under the top line.
  const headroom = height > valueHeight * 2 ? height / (height - valueHeight) : 1
  const top = max ?? roundTop(Math.max(0, ...data) * headroom)
  const share = (value: number) => (top > 0 ? Math.min(Math.max(value, 0), top) / top : 0)
  const ticks = props.ticks ?? defaultTicks(top, data)
  const styles = barChart({ color, hasScale: ticks.length > 0 })
  const format = (value: number, index: number) => (formatValue ? formatValue(value, index) : String(value))
  const values = top > 0 ? valueLabels({ data, top, width, height, format: formatTick }) : []

  return (
    <div className={cn(styles.base(), className)}>
      {ticks.length > 0 ? (
        <div className={styles.scale()} style={{ height }} aria-hidden="true">
          <div className={styles.scaleWidth()}>
            {ticks.map((tick) => (
              <span key={tick}>{formatTick(tick)}</span>
            ))}
          </div>
          {ticks.map((tick) => (
            <span key={tick} className={styles.tick()} style={{ bottom: `${share(tick) * 100}%` }}>
              {formatTick(tick)}
            </span>
          ))}
        </div>
      ) : null}
      <div
        ref={plotRef}
        className={styles.plot()}
        style={{ height }}
        role="img"
        aria-label={props['aria-label']}
        onPointerLeave={() => setHover(null)}
      >
        {[...new Set([0, ...ticks])].map((tick) => (
          <div
            key={tick}
            className={styles.gridline()}
            style={{ bottom: `${share(tick) * 100}%`, maskImage: lineMask(share(tick) * height, values) }}
          />
        ))}
        {data.map((value, i) => (
          // The whole column is the hover target, not just the bar, so short
          // and zero bars are still easy to point at.
          <div key={i} className={styles.slot()} onPointerEnter={() => setHover(i)}>
            {value > 0 ? (
              <div
                className={barChart({ color, isDimmed: hover !== null && hover !== i }).bar()}
                style={{ height: `${share(value) * 100}%` }}
              />
            ) : null}
            {hover === i ? (
              <div className={styles.tooltip()}>
                <span className={styles.tooltipValue()}>{format(value, i)}</span>
                {labels?.[i] ? <span className={styles.tooltipLabel()}>{labels[i]}</span> : null}
              </div>
            ) : null}
          </div>
        ))}
        {values.map(({ index, text, x, y }) => (
          <span key={index} className={styles.value()} style={{ left: x, bottom: y }}>
            {text}
          </span>
        ))}
      </div>
      {labels?.length ? (
        <div className={styles.axis()} aria-hidden="true">
          {width > 0
            ? axisIndexes(labels, width).map((index) => {
                const label = labels[index] ?? ''
                const center = ((index + 0.5) / data.length) * width
                return (
                  <span key={index} className={styles.axisLabel()} style={{ left: clampToPlot(center, textWidth(label) / 2, width) }}>
                    {label}
                  </span>
                )
              })
            : null}
        </div>
      ) : null}
      <table className="sr-only">
        <caption>{props['aria-label']}</caption>
        <tbody>
          {data.map((value, i) => (
            <tr key={i}>
              <th scope="row">{labels?.[i] ?? i + 1}</th>
              <td>{format(value, i)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
