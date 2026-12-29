import { tv } from 'tailwind-variants'

export const radioGroup = tv({
  slots: {
    base: 'flex flex-col gap-2',
    label: 'text-sm font-medium text-foreground',
    options: 'flex flex-col gap-2 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-4',
    description: 'text-xs text-foreground/60',
    errorMessage: 'text-xs text-danger',
  },
})

export const radio = tv({
  slots: {
    base: 'group relative inline-flex cursor-pointer items-center gap-2 select-none data-[disabled=true]:cursor-not-allowed',
    circle: [
      'flex shrink-0 items-center justify-center rounded-full border-2 border-default',
      'transition-colors duration-150',
      'group-data-[hover=true]:border-default-foreground/40',
      'group-data-[invalid=true]:border-danger',
      'group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-focus group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background',
      'group-data-[disabled=true]:opacity-50',
    ],
    dot: 'rounded-full opacity-0 transition-opacity duration-150 group-data-[selected=true]:opacity-100',
    label: 'text-foreground group-data-[disabled=true]:opacity-50',
  },
  variants: {
    color: {
      default: { circle: 'group-data-[selected=true]:border-default-foreground', dot: 'bg-default-foreground' },
      primary: { circle: 'group-data-[selected=true]:border-primary', dot: 'bg-primary' },
      secondary: { circle: 'group-data-[selected=true]:border-secondary', dot: 'bg-secondary' },
      success: { circle: 'group-data-[selected=true]:border-success', dot: 'bg-success' },
      warning: { circle: 'group-data-[selected=true]:border-warning', dot: 'bg-warning' },
      danger: { circle: 'group-data-[selected=true]:border-danger', dot: 'bg-danger' },
    },
    size: {
      sm: { circle: 'size-4', dot: 'size-1.5', label: 'text-sm' },
      md: { circle: 'size-5', dot: 'size-2', label: 'text-sm' },
      lg: { circle: 'size-6', dot: 'size-2.5', label: 'text-base' },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'md',
  },
})
