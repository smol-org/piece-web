import { tv } from 'tailwind-variants'

export const alert = tv({
  slots: {
    base: 'flex items-start gap-3 rounded-lg p-4',
    // As tall as the title's line, so an icon of any size centers on it
    icon: 'flex h-5 shrink-0 items-center',
    content: 'flex flex-1 flex-col gap-0.5',
    title: 'text-sm font-medium',
    description: 'text-sm',
    closeButton: [
      '-my-0.5 flex shrink-0 rounded-md p-1 opacity-70 outline-none transition-opacity',
      'data-[hover=true]:opacity-100',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
    ],
  },
  variants: {
    variant: {
      solid: {},
      faded: { base: 'border' },
      outline: { base: 'border-2 bg-transparent' },
    },
    color: {
      default: {},
      primary: {},
      secondary: {},
      success: {},
      warning: {},
      danger: {},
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
  ],
  defaultVariants: {
    variant: 'faded',
    color: 'default',
  },
})
