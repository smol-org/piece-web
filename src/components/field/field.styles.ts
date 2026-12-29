import { tv } from 'tailwind-variants'

export const field = tv({
  slots: {
    base: 'group flex flex-col gap-1.5',
    label: 'text-sm font-medium text-foreground group-data-[disabled=true]:opacity-50',
    required: 'ml-0.5 text-danger',
    helperRow: 'flex items-start justify-between gap-3',
    description: 'text-xs text-foreground/60',
    errorMessage: 'text-xs text-danger',
    counter: 'ml-auto shrink-0 text-xs text-foreground/60 tabular-nums',
  },
  variants: {
    fullWidth: {
      true: { base: 'w-full' },
      false: { base: 'w-fit' },
    },
  },
  defaultVariants: {
    fullWidth: false,
  },
})
