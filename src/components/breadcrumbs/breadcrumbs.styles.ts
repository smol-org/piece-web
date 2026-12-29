import { tv } from 'tailwind-variants'

export const breadcrumbs = tv({
  slots: {
    base: 'flex items-center gap-1.5 text-sm',
    item: [
      'text-foreground/60 outline-none transition-colors',
      'data-[hover=true]:text-foreground',
      'data-[current=true]:font-medium data-[current=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:rounded-sm',
    ],
    more: '-mx-1 h-6 w-6 min-w-6 rounded-md text-foreground/60',
    separator: 'text-foreground/30',
  },
})
