import { tv } from 'tailwind-variants'

export const spinner = tv({
  slots: {
    base: 'shrink-0 motion-reduce:animate-breathe',
    part: 'animate-blink motion-reduce:animate-none',
  },
  variants: {
    variant: {
      ring: { base: 'animate-spin' },
      // SVG has no conic gradient, so the arc is the svg's own background cut into a ring.
      arc: {
        base: [
          'animate-spin rounded-full bg-[conic-gradient(transparent_12%,currentColor)]',
          '[mask:radial-gradient(closest-side,transparent_72%,#000_76%)]',
        ],
      },
      spokes: '',
      dots: '',
      pieces: '',
    },
    size: {
      sm: { base: 'size-3.5' },
      md: { base: 'size-4' },
      lg: { base: 'size-5' },
      xl: { base: 'size-6' },
    },
  },
  defaultVariants: {
    variant: 'ring',
    size: 'md',
  },
})
