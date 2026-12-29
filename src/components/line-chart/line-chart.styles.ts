import { tv } from 'tailwind-variants'

export const lineChart = tv({
  slots: {
    base: 'grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-xs text-foreground/60 tabular-nums select-none',
    // As wide as its longest label, which sits in it invisibly
    scale: 'relative',
    scaleWidth: 'invisible flex flex-col',
    tick: 'absolute left-0 -translate-y-1/2',
    plot: 'relative min-w-0 touch-pan-y',
    gridline: 'absolute inset-x-0 h-px -translate-y-1/2 bg-border',
    svg: 'absolute inset-0 size-full overflow-visible',
    line: 'fill-none',
    area: 'stroke-none',
    crosshair: 'pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-foreground/25',
    dot: 'pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background',
    tooltip: [
      'pointer-events-none absolute z-10 flex -translate-y-1/2 items-baseline gap-1.5 rounded-md bg-foreground px-2 py-1 whitespace-nowrap text-background shadow-md',
    ],
    tooltipValue: 'text-xs font-semibold',
    tooltipLabel: 'text-[11px] opacity-70',
    axis: 'col-start-2 flex justify-between',
  },
  variants: {
    color: {
      default: { line: 'stroke-foreground/60', area: 'fill-foreground/10', dot: 'bg-foreground/60' },
      primary: { line: 'stroke-primary', area: 'fill-primary/10', dot: 'bg-primary' },
      secondary: { line: 'stroke-secondary', area: 'fill-secondary/10', dot: 'bg-secondary' },
      success: { line: 'stroke-success', area: 'fill-success/10', dot: 'bg-success' },
      warning: { line: 'stroke-warning', area: 'fill-warning/10', dot: 'bg-warning' },
      danger: { line: 'stroke-danger', area: 'fill-danger/10', dot: 'bg-danger' },
    },
  },
  defaultVariants: { color: 'primary' },
})
