import { tv } from 'tailwind-variants'
import { popoverMotion } from '@/styles/motion'

export const popover = tv({
  base: [
    'z-50 rounded-lg border border-border bg-content1 p-4 text-sm text-foreground shadow-lg outline-none',
    ...popoverMotion,
  ],
})
