import { tv } from 'tailwind-variants'

export const snippet = tv({
  slots: {
    base: 'inline-flex min-w-0 items-center gap-2 rounded-lg font-mono',
    symbol: 'shrink-0 select-none opacity-50',
    text: 'min-w-0 flex-1 truncate',
    button: [
      'flex shrink-0 items-center justify-center rounded-md p-1 outline-none transition-colors',
      'opacity-70 data-[hover=true]:bg-foreground/10 data-[hover=true]:opacity-100',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
  },
  variants: {
    variant: {
      flat: '',
      outline: { base: 'border' },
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
      sm: { base: 'h-8 pr-1 pl-2.5 text-sm' },
      md: { base: 'h-10 pr-1.5 pl-3 text-sm' },
      lg: { base: 'h-12 pr-2 pl-4 text-base' },
    },
  },
  compoundVariants: [
    { variant: 'flat', color: 'default', class: { base: 'bg-content2 text-foreground' } },
    { variant: 'flat', color: 'primary', class: { base: 'bg-primary/10 text-primary' } },
    { variant: 'flat', color: 'secondary', class: { base: 'bg-secondary/10 text-secondary' } },
    { variant: 'flat', color: 'success', class: { base: 'bg-success/10 text-success' } },
    { variant: 'flat', color: 'warning', class: { base: 'bg-warning/10 text-warning' } },
    { variant: 'flat', color: 'danger', class: { base: 'bg-danger/10 text-danger' } },
    { variant: 'outline', color: 'default', class: { base: 'border-border text-foreground' } },
    { variant: 'outline', color: 'primary', class: { base: 'border-primary/40 text-primary' } },
    { variant: 'outline', color: 'secondary', class: { base: 'border-secondary/40 text-secondary' } },
    { variant: 'outline', color: 'success', class: { base: 'border-success/40 text-success' } },
    { variant: 'outline', color: 'warning', class: { base: 'border-warning/40 text-warning' } },
    { variant: 'outline', color: 'danger', class: { base: 'border-danger/40 text-danger' } },
  ],
  defaultVariants: { variant: 'flat', color: 'default', size: 'md' },
})
