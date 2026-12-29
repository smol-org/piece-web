import type { CSSProperties } from 'react'
import { tv } from 'tailwind-variants'

// Only animating while shown means turning `isShown` back on restarts the animation.
const arrive = 'motion-safe:data-[shown=true]:animate-reveal'

export const reveal = tv({
  slots: {
    block: arrive,
    hiddenText: 'sr-only',
    word: 'inline-block whitespace-nowrap',
    letter: `inline-block ${arrive}`,
  },
})

interface RevealMotion {
  index: number
  step: number
  distance: number
  isHorizontal?: boolean
}

export function revealStyle({ index, step, distance, isHorizontal = false }: RevealMotion) {
  return {
    animationDelay: `${index * step}ms`,
    '--reveal-x': isHorizontal ? `${distance}px` : '0px',
    '--reveal-y': isHorizontal ? '0px' : `${distance}px`,
  } as CSSProperties
}
