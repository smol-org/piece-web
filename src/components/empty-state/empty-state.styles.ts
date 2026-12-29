import { tv } from 'tailwind-variants'

export const emptyState = tv({
  slots: {
    base: 'flex flex-col items-center justify-center text-center',
    icon: 'flex items-center justify-center rounded-xl bg-content2 text-foreground/50',
    title: 'font-semibold text-foreground',
    description: 'max-w-sm text-foreground/55',
    actions: 'flex flex-wrap items-center justify-center gap-2',
  },
  variants: {
    size: {
      sm: { base: 'gap-2 p-4', icon: 'size-9', title: 'text-sm', description: 'text-xs', actions: 'mt-1' },
      md: { base: 'gap-3 p-8', icon: 'size-12', title: 'text-base', description: 'text-sm', actions: 'mt-2' },
      lg: { base: 'gap-4 p-12', icon: 'size-16', title: 'text-lg', description: 'text-base', actions: 'mt-3' },
    },
  },
  defaultVariants: { size: 'md' },
})
