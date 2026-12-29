import { cn } from '@/utils/cn'
import { reveal, revealStyle } from './reveal.styles'
import type { RevealProps } from './reveal.types'

export function Reveal({
  children,
  isShown = true,
  index = 0,
  distance = 12,
  step = 25,
  isHorizontal = false,
  className,
}: RevealProps) {
  return (
    <div
      className={cn(reveal().block(), className)}
      data-shown={isShown}
      style={revealStyle({ index, step, distance, isHorizontal })}
    >
      {children}
    </div>
  )
}
