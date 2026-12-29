import { tv } from 'tailwind-variants'
import { surfaceMotion } from '@/styles/motion'

export const modal = tv({
  slots: {
    backdrop: 'items-center justify-center p-4',
    base: ['max-h-full w-full rounded-xl border border-border', ...surfaceMotion],
  },
  variants: {
    size: {
      sm: { base: 'max-w-sm' },
      md: { base: 'max-w-md' },
      lg: { base: 'max-w-lg' },
      xl: { base: 'max-w-xl' },
      '2xl': { base: 'max-w-4xl' },
      full: { base: 'h-full max-w-full rounded-none' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
