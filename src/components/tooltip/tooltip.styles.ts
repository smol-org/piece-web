import { tv } from 'tailwind-variants'
import { popoverMotion } from '@/styles/motion'

export const tooltip = tv({
  base: ['z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-md', ...popoverMotion],
})
