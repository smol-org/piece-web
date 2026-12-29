import { forwardRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { spinner } from './spinner.styles'
import type { SpinnerProps, SpinnerVariant } from './spinner.types'

const spokes = [0, 45, 90, 135, 180, 225, 270, 315]
const dots = [3, 12, 21]
// Bottom left, up, then right, the way a P is drawn.
const pieces = [
  { x: 1, y: 13 },
  { x: 1, y: 1 },
  { x: 13, y: 1 },
]

// Negative delays start every part mid-loop, so none of them wait for their turn at first.
function blink(index: number, count: number, step: number, duration: number): CSSProperties {
  return { animationDuration: `${duration}ms`, animationDelay: `${(index - count) * step}ms` }
}

const drawings: Record<SpinnerVariant, (partClass: string) => ReactNode> = {
  ring: () => (
    <>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12c0-5.523-4.477-10-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  arc: () => null,
  spokes: (partClass) =>
    spokes.map((angle, index) => (
      <path
        key={angle}
        d="M12 2.5V7"
        transform={`rotate(${angle} 12 12)`}
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        className={partClass}
        style={blink(index, spokes.length, 100, 800)}
      />
    )),
  dots: (partClass) =>
    dots.map((x, index) => (
      <circle key={x} cx={x} cy="12" r="3" fill="currentColor" className={partClass} style={blink(index, dots.length, 160, 960)} />
    )),
  pieces: (partClass) =>
    pieces.map(({ x, y }, index) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width="10"
        height="10"
        rx="2.5"
        fill="currentColor"
        className={partClass}
        style={blink(index, pieces.length, 480, 1440)}
      />
    )),
}

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ variant = 'ring', size, className, ...restProps }, ref) => {
    const styles = spinner({ variant, size })
    const label = restProps['aria-label']

    return (
      <svg
        ref={ref}
        viewBox="0 0 24 24"
        fill="none"
        className={cn(styles.base(), className)}
        role={label ? 'progressbar' : undefined}
        aria-hidden={label ? undefined : true}
        {...restProps}
      >
        {drawings[variant](styles.part())}
      </svg>
    )
  },
)

Spinner.displayName = 'Spinner'
