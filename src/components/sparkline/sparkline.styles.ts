import { tv } from 'tailwind-variants'

export const sparkline = tv({
  slots: {
    base: 'relative w-full touch-none select-none',
    svg: 'absolute inset-0 size-full overflow-visible',
    line: 'fill-none',
    area: 'stroke-none',
    crosshair: 'pointer-events-none absolute top-0 bottom-0 w-px bg-foreground/25',
    dot: 'pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-content1',
    tooltip: [
      'pointer-events-none fixed z-50 flex -translate-x-1/2 -translate-y-full flex-col items-center rounded-md bg-foreground px-2 py-1 whitespace-nowrap text-background shadow-md',
    ],
    tooltipValue: 'text-xs font-semibold',
    tooltipLabel: 'text-[10px] opacity-70',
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
