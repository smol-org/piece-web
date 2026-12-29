import { tv } from 'tailwind-variants'

export const badge = tv({
  slots: {
    base: 'relative inline-flex shrink-0',
    content: [
      'absolute z-10 flex items-center justify-center rounded-full font-medium',
      'transition-opacity duration-150',
      'ring-2 ring-background',
    ],
  },
  variants: {
    color: {
      default: { content: 'bg-default text-default-foreground' },
      primary: { content: 'bg-primary text-primary-foreground' },
      secondary: { content: 'bg-secondary text-secondary-foreground' },
      success: { content: 'bg-success text-success-foreground' },
      warning: { content: 'bg-warning text-warning-foreground' },
      danger: { content: 'bg-danger text-danger-foreground' },
    },
    size: {
      sm: { content: 'text-[10px]' },
      md: { content: 'text-xs' },
      lg: { content: 'text-sm' },
    },
    isDot: {
      true: { content: 'size-2.5 p-0' },
      false: { content: 'h-5 min-w-5 px-1' },
    },
    placement: {
      'top-right': { content: 'top-0 right-0 translate-x-1/2 -translate-y-1/2' },
      'top-left': { content: 'top-0 left-0 -translate-x-1/2 -translate-y-1/2' },
      'bottom-right': { content: 'bottom-0 right-0 translate-x-1/2 translate-y-1/2' },
      'bottom-left': { content: 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2' },
    },
    isInvisible: {
      true: { content: 'opacity-0' },
    },
  },
  defaultVariants: {
    color: 'default',
    size: 'md',
    isDot: false,
    placement: 'top-right',
    isInvisible: false,
  },
})
