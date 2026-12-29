import { tv } from 'tailwind-variants'
import { pressPop } from '@/styles/motion'

export const card = tv({
  slots: {
    base: [
      'flex flex-col overflow-hidden rounded-xl border border-border bg-content1 text-foreground',
      'transition-shadow duration-150',
      'outline-none',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    header: 'flex items-center gap-2 p-4 pb-0',
    body: 'flex-1 p-4 text-sm text-foreground/70',
    footer: 'flex items-center gap-2 p-4 pt-0',
  },
  variants: {
    shadow: {
      none: { base: 'shadow-none' },
      sm: { base: 'shadow-sm' },
      md: { base: 'shadow-md' },
      lg: { base: 'shadow-lg' },
    },
    isPressable: {
      true: { base: ['relative cursor-pointer data-[hover=true]:shadow-md', ...pressPop] },
    },
  },
  defaultVariants: {
    shadow: 'sm',
    isPressable: false,
  },
})
