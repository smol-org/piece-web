// Room for a value above a bar, and roughly how wide a 12px character is.
export const valueHeight = 18
const characterWidth = 7

export const textWidth = (text: string) => text.length * characterWidth

export function roundTop(value: number) {
  if (value <= 1) return 1
  const unit = 10 ** Math.floor(Math.log10(value))
  return ([1, 2, 3, 4, 5, 6, 8].find((step) => step * unit >= value) ?? 10) * unit
}

export function defaultTicks(top: number, data: readonly number[]) {
  if (top <= 0) return [0]
  const middle = top / 2
  // Half a command makes no sense on a scale of whole ones
  return data.every(Number.isInteger) && !Number.isInteger(middle) ? [0, top] : [0, middle, top]
}

// Which bars get their label printed: the first, the last and a few evenly between them.
export function axisIndexes(labels: readonly string[], width: number) {
  const last = labels.length - 1
  if (last < 1) return labels.map((_, index) => index)
  const widest = Math.max(...labels.map(textWidth))
  const room = Math.min(labels.length, 7, Math.max(2, Math.floor(width / (widest + 16))))
  let count = Math.min(room, 4)
  for (let even = room; even > 2; even--) {
    if (last % (even - 1) === 0) {
      count = even
      break
    }
  }
  return Array.from({ length: count }, (_, index) => Math.round((index * last) / (count - 1)))
}

export interface ValueLabel {
  index: number
  text: string
  // Center and distance from the bottom of the plot, in pixels.
  x: number
  y: number
}

interface ValueLabelOptions {
  data: readonly number[]
  top: number
  width: number
  height: number
  format: (value: number) => string
}

// The highest and the last bar's value, unless it would land on another bar or on the other value.
export function valueLabels({ data, top, width, height, format }: ValueLabelOptions): ValueLabel[] {
  if (data.length === 0 || width === 0) return []
  const column = width / data.length
  const barHeight = (value: number) => (Math.min(Math.max(value, 0), top) / top) * height
  const placed: ValueLabel[] = []

  for (const index of new Set([data.lastIndexOf(Math.max(...data)), data.length - 1])) {
    const value = data[index] ?? 0
    const text = format(value)
    const half = textWidth(text) / 2
    const x = clampToPlot((index + 0.5) * column, half, width)
    const y = barHeight(value)
    const hitsBar = data.some(
      (other, at) => at !== index && barHeight(other) > y && (at + 1) * column > x - half && at * column < x + half,
    )
    const hitsValue = placed.some(
      (other) => Math.abs(other.x - x) < half + textWidth(other.text) / 2 && Math.abs(other.y - y) < valueHeight,
    )
    if (!hitsBar && !hitsValue) placed.push({ index, text, x, y })
  }
  return placed
}

export const clampToPlot = (x: number, half: number, width: number) => Math.max(half, Math.min(x, width - half))

// Leaves a gap in a scale line where a value sits on it. The chart doesn't know the color it's
// drawn on, so the value can't cover the line with a background.
export function lineMask(y: number, values: readonly ValueLabel[]) {
  const crossed = values.filter((value) => y > value.y && y < value.y + valueHeight).sort((a, b) => a.x - b.x)
  if (crossed.length === 0) return undefined
  const stops = crossed.flatMap(({ x, text }) => {
    const [start, end] = [x - textWidth(text) / 2 - 3, x + textWidth(text) / 2 + 3]
    return [`#000 ${start}px`, `transparent ${start}px`, `transparent ${end}px`, `#000 ${end}px`]
  })
  return `linear-gradient(to right, ${stops.join(', ')})`
}
