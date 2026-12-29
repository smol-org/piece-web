import { tv } from 'tailwind-variants'

export const progress = tv({
  slots: {
    base: 'flex flex-col gap-1.5',
    labelRow: 'flex items-center justify-between text-sm',
    label: 'font-medium text-foreground',
    valueLabel: 'text-foreground/60',
    track: 'relative w-full overflow-hidden rounded-full bg-content2',
    fill: 'h-full rounded-full transition-[width] duration-300 ease-out-cubic',
    indeterminateFill: 'absolute inset-y-0 w-2/5 rounded-full',
  },
  variants: {
    color: {
      default: { fill: 'bg-default', indeterminateFill: 'bg-default' },
      primary: { fill: 'bg-primary', indeterminateFill: 'bg-primary' },
      secondary: { fill: 'bg-secondary', indeterminateFill: 'bg-secondary' },
      success: { fill: 'bg-success', indeterminateFill: 'bg-success' },
      warning: { fill: 'bg-warning', indeterminateFill: 'bg-warning' },
      danger: { fill: 'bg-danger', indeterminateFill: 'bg-danger' },
    },
    size: {
      sm: { track: 'h-1.5' },
      md: { track: 'h-2.5' },
      lg: { track: 'h-3.5' },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
  },
})

export const circularProgress = tv({
  slots: {
    base: 'inline-flex flex-col items-center gap-1.5',
    svg: 'transform -rotate-90',
    track: 'stroke-content2',
    fill: 'transition-[stroke-dashoffset] duration-300 ease-out-cubic',
    valueLabel: 'text-sm font-medium text-foreground',
  },
  variants: {
    color: {
      default: { fill: 'stroke-default' },
      primary: { fill: 'stroke-primary' },
      secondary: { fill: 'stroke-secondary' },
      success: { fill: 'stroke-success' },
      warning: { fill: 'stroke-warning' },
      danger: { fill: 'stroke-danger' },
    },
    size: {
      sm: { svg: 'size-12' },
      md: { svg: 'size-16' },
      lg: { svg: 'size-20' },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
  },
})
