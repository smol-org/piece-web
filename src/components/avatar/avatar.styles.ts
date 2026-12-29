import { tv } from 'tailwind-variants'

export const avatar = tv({
  base: [
    'relative inline-flex shrink-0 items-center justify-center overflow-hidden',
    'bg-content2 text-foreground font-medium',
    'select-none',
  ],
  variants: {
    size: {
      sm: 'size-8 text-xs',
      md: 'size-10 text-sm',
      lg: 'size-12 text-base',
      xl: 'size-16 text-lg',
    },
    radius: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
    color: {
      default: 'bg-content2 text-foreground',
      primary: 'bg-primary/15 text-primary',
      secondary: 'bg-secondary/15 text-secondary',
      success: 'bg-success/15 text-success',
      warning: 'bg-warning/15 text-warning',
      danger: 'bg-danger/15 text-danger',
    },
    isBordered: {
      true: 'ring-2 ring-background outline-2 outline-border',
    },
  },
  defaultVariants: {
    size: 'md',
    radius: 'full',
    color: 'default',
    isBordered: false,
  },
})
