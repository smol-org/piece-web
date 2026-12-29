import { tv } from 'tailwind-variants'

export const barChart = tv({
  slots: {
    base: 'grid w-full gap-x-3 gap-y-2 text-xs text-foreground/60 tabular-nums select-none',
    // As wide as its longest label, which sits in it invisibly
    scale: 'relative',
    scaleWidth: 'invisible flex flex-col',
    tick: 'absolute left-0 translate-y-1/2',
    plot: 'relative flex min-w-0 items-end',
    // Whole pixels, a mask on half a pixel makes the line fainter than the others
    gridline: 'absolute inset-x-0 -mb-px h-px bg-border',
    slot: 'relative flex h-full min-w-0 flex-1 cursor-default items-end justify-center px-px',
    bar: 'w-full max-w-6 rounded-t-[4px] transition-[opacity] duration-150',
    value: 'pointer-events-none absolute -translate-x-1/2 pb-0.5 leading-4 font-medium whitespace-nowrap text-foreground',
    tooltip: [
      'pointer-events-none absolute bottom-full z-10 mb-2 flex flex-col items-center rounded-md bg-foreground px-2 py-1 whitespace-nowrap text-background shadow-md',
    ],
    tooltipValue: 'text-xs font-semibold',
    tooltipLabel: 'text-[10px] opacity-70',
    axis: 'relative h-4',
    axisLabel: 'absolute -translate-x-1/2 whitespace-nowrap',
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
    hasScale: {
      true: { base: 'grid-cols-[auto_1fr]', axis: 'col-start-2' },
    },
    isDimmed: {
      true: { bar: 'opacity-40' },
    },
  },
  defaultVariants: { color: 'primary' },
})
