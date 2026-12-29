import { tv } from 'tailwind-variants'

export const chip = tv({
  slots: {
    base: 'flex items-center gap-1 rounded-full whitespace-nowrap',
    content: 'truncate px-0.5',
    dot: 'mr-0.5 shrink-0 rounded-full bg-current motion-safe:data-[pulsing=true]:animate-pulse',
    closeButton: [
      'flex shrink-0 items-center justify-center rounded-full p-0.5 outline-none transition-colors',
      'data-[hover=true]:bg-black/10',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
  },
  variants: {
    variant: {
      solid: '',
      faded: { base: 'border' },
      outline: { base: 'border-2 bg-transparent' },
      light: { base: 'bg-transparent' },
    },
    color: {
      default: '',
      primary: '',
      secondary: '',
      success: '',
      warning: '',
      danger: '',
    },
    size: {
      sm: { base: 'h-6 px-2 text-xs', content: 'text-xs', dot: 'size-1.5' },
      md: { base: 'h-7 px-2.5 text-sm', content: 'text-sm', dot: 'size-2' },
      lg: { base: 'h-8 px-3 text-base', content: 'text-base', dot: 'size-2.5' },
    },
  },
  compoundVariants: [
    { variant: 'solid', color: 'default', class: { base: 'bg-default text-default-foreground' } },
    { variant: 'solid', color: 'primary', class: { base: 'bg-primary text-primary-foreground' } },
    { variant: 'solid', color: 'secondary', class: { base: 'bg-secondary text-secondary-foreground' } },
    { variant: 'solid', color: 'success', class: { base: 'bg-success text-success-foreground' } },
    { variant: 'solid', color: 'warning', class: { base: 'bg-warning text-warning-foreground' } },
    { variant: 'solid', color: 'danger', class: { base: 'bg-danger text-danger-foreground' } },

    { variant: 'faded', color: 'default', class: { base: 'bg-content2 text-foreground border-border' } },
    { variant: 'faded', color: 'primary', class: { base: 'bg-primary/10 text-primary border-primary/30' } },
    { variant: 'faded', color: 'secondary', class: { base: 'bg-secondary/10 text-secondary border-secondary/30' } },
    { variant: 'faded', color: 'success', class: { base: 'bg-success/10 text-success border-success/30' } },
    { variant: 'faded', color: 'warning', class: { base: 'bg-warning/10 text-warning border-warning/30' } },
    { variant: 'faded', color: 'danger', class: { base: 'bg-danger/10 text-danger border-danger/30' } },

    { variant: 'outline', color: 'default', class: { base: 'border-border text-foreground' } },
    { variant: 'outline', color: 'primary', class: { base: 'border-primary text-primary' } },
    { variant: 'outline', color: 'secondary', class: { base: 'border-secondary text-secondary' } },
    { variant: 'outline', color: 'success', class: { base: 'border-success text-success' } },
    { variant: 'outline', color: 'warning', class: { base: 'border-warning text-warning' } },
    { variant: 'outline', color: 'danger', class: { base: 'border-danger text-danger' } },

    { variant: 'light', color: 'default', class: { base: 'text-foreground' } },
    { variant: 'light', color: 'primary', class: { base: 'text-primary' } },
    { variant: 'light', color: 'secondary', class: { base: 'text-secondary' } },
    { variant: 'light', color: 'success', class: { base: 'text-success' } },
    { variant: 'light', color: 'warning', class: { base: 'text-warning' } },
    { variant: 'light', color: 'danger', class: { base: 'text-danger' } },
  ],
  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
  },
})
