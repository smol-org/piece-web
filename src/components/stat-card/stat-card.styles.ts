import { tv } from 'tailwind-variants'

export const statCard = tv({
  slots: {
    base: 'flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-content1 p-4 text-foreground shadow-sm',
    header: 'flex items-start justify-between gap-3',
    label: 'text-sm text-foreground/60',
    icon: 'flex size-8 shrink-0 items-center justify-center rounded-lg bg-content2 text-foreground/60',
    valueRow: 'flex flex-wrap items-baseline gap-x-2 gap-y-0.5',
    value: 'text-2xl font-semibold tracking-tight',
    description: 'text-sm text-foreground/50',
    delta: 'text-xs font-medium',
    chart: 'mt-auto',
  },
  variants: {
    tone: {
      good: { delta: 'text-success' },
      bad: { delta: 'text-danger' },
      neutral: { delta: 'text-foreground/50' },
    },
  },
  defaultVariants: { tone: 'neutral' },
})
