import { useState } from 'react'
import type { PointerEvent } from 'react'
import { cn } from '@/utils/cn'
import { lineChart } from './line-chart.styles'
import type { LineChartProps } from './line-chart.types'

interface Point {
  index: number
  value: number
}

// Splits the data at its gaps.
function toRuns(data: LineChartProps['data']): Point[][] {
  const runs: Point[][] = []
  data.forEach((value, index) => {
    if (value === null) return
    if (index === 0 || data[index - 1] === null) runs.push([])
    runs.at(-1)?.push({ index, value })
  })
  return runs
}

// Like Sparkline, the SVG stretches to its box and the line keeps its width. Everything that isn't
// allowed to stretch is HTML on top.
export function LineChart(props: LineChartProps) {
  const { data, labels, axisLabels, color, height = 144, min = 0, formatTick = String, formatValue, className } = props
  const styles = lineChart({ color })
  const [hover, setHover] = useState<number | null>(null)

  const max = props.max ?? Math.max(min + 1, ...data.map((value) => value ?? min))
  const ticks = props.ticks ?? [min, (min + max) / 2, max]
  const last = data.length - 1
  const x = (index: number) => (last > 0 ? (index / last) * 100 : 100)
  const y = (value: number) => (max > min ? (1 - (Math.min(Math.max(value, min), max) - min) / (max - min)) * 100 : 100)
  const format = (value: number, index: number) => (formatValue ? formatValue(value, index) : String(value))

  const runs = toRuns(data).map((run) => {
    const path = `M${run.map(({ index, value }) => `${x(index)},${y(value)}`).join('L')}`
    const [start, end] = [x(run[0]?.index ?? 0), x(run.at(-1)?.index ?? 0)]
    // A lone point has no length, its round cap draws it as a dot
    return { start, line: run.length === 1 ? `${path}h0` : path, area: `${path}L${end},100L${start},100Z` }
  })

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    if (last < 0 || width === 0) return
    setHover(Math.round(Math.min(Math.max((event.clientX - left) / width, 0), 1) * last))
  }

  const hoverValue = hover === null ? null : (data[hover] ?? null)

  return (
    <div className={cn(styles.base(), className)}>
      <div className={styles.scale()} style={{ height }} aria-hidden="true">
        <div className={styles.scaleWidth()}>
          {ticks.map((tick) => (
            <span key={tick}>{formatTick(tick)}</span>
          ))}
        </div>
        {ticks.map((tick) => (
          <span key={tick} className={styles.tick()} style={{ top: `${y(tick)}%` }}>
            {formatTick(tick)}
          </span>
        ))}
      </div>
      <div
        className={styles.plot()}
        style={{ height }}
        role="img"
        aria-label={props['aria-label']}
        onPointerDown={onPointerMove}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((tick) => (
          <div key={tick} className={styles.gridline()} style={{ top: `${y(tick)}%` }} />
        ))}
        <svg className={styles.svg()} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {runs.map(({ start, line, area }) => (
            <g key={start}>
              <path d={area} className={styles.area()} />
              <path
                d={line}
                className={styles.line()}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </svg>
        {hover !== null && hoverValue !== null ? (
          <>
            <div className={styles.crosshair()} style={{ left: `${x(hover)}%` }} />
            <div className={styles.dot()} style={{ left: `${x(hover)}%`, top: `${y(hoverValue)}%` }} />
            <div
              className={styles.tooltip()}
              // On the side with more room, so it never leaves the plot
              style={{
                top: `${y(hoverValue)}%`,
                ...(x(hover) < 50 ? { left: `calc(${x(hover)}% + 12px)` } : { right: `calc(${100 - x(hover)}% + 12px)` }),
              }}
            >
              <span className={styles.tooltipValue()}>{format(hoverValue, hover)}</span>
              {labels?.[hover] ? <span className={styles.tooltipLabel()}>{labels[hover]}</span> : null}
            </div>
          </>
        ) : null}
      </div>
      {axisLabels ? (
        <div className={styles.axis()} aria-hidden="true">
          {axisLabels.map((label, index) => (
            <span key={index}>{label}</span>
          ))}
        </div>
      ) : null}
      <table className="sr-only">
        <caption>{props['aria-label']}</caption>
        <tbody>
          {data.map((value, index) =>
            value === null ? null : (
              <tr key={index}>
                <th scope="row">{labels?.[index] ?? index + 1}</th>
                <td>{format(value, index)}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}
