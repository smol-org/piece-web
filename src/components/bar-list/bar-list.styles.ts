import { tv } from 'tailwind-variants'

export const barList = tv({
  slots: {
    base: 'flex w-full flex-col gap-3',
    item: 'flex flex-col gap-1.5',
    row: 'flex items-baseline justify-between gap-3 text-sm',
    label: 'min-w-0 truncate text-foreground/80',
    value: 'shrink-0 font-medium tabular-nums',
    track: 'h-2 w-full',
    bar: 'h-full rounded-r-[4px]',
  },
  variants: {
    color: {
      default: { bar: 'bg-foreground/60' },
      primary: { bar: 'bg-primary' },
      secondary: { bar: 'bg-secondary' },
      success: { bar: 'bg-success' },
      warning: { bar: 'bg-warning' },
      danger: { bar: 'bg-danger' },
    },
  },
  defaultVariants: { color: 'primary' },
})
