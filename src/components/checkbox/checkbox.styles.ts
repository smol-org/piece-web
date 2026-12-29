import { tv } from 'tailwind-variants'

export const checkbox = tv({
  slots: {
    base: 'group relative inline-flex cursor-pointer items-center gap-2 select-none data-[disabled=true]:cursor-not-allowed',
    box: [
      'flex shrink-0 items-center justify-center rounded-md border-2 border-default',
      'transition-colors duration-150',
      'group-data-[hover=true]:border-default-foreground/40',
      'group-data-[selected=true]:border-transparent',
      'group-data-[invalid=true]:border-danger group-data-[invalid=true]:group-data-[selected=true]:bg-danger group-data-[invalid=true]:group-data-[selected=true]:text-danger-foreground',
      'group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-focus group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background',
      'group-data-[disabled=true]:opacity-50',
    ],
    icon: 'opacity-0 transition-opacity duration-150 group-data-[selected=true]:opacity-100',
    text: 'flex min-w-0 flex-col gap-0.5 group-data-[disabled=true]:opacity-50',
    label: 'text-foreground',
    description: 'text-xs text-foreground/60',
  },
  variants: {
    labelPlacement: {
      // A settings row: the text in front, the control at the far end
      start: { base: 'flex w-full flex-row-reverse justify-between gap-4', label: 'font-medium' },
      end: {},
    },
    hasDescription: {
      true: { label: 'font-medium' },
    },
    color: {
      default: { box: 'group-data-[selected=true]:bg-default group-data-[selected=true]:text-default-foreground' },
      primary: { box: 'group-data-[selected=true]:bg-primary group-data-[selected=true]:text-primary-foreground' },
      secondary: { box: 'group-data-[selected=true]:bg-secondary group-data-[selected=true]:text-secondary-foreground' },
      success: { box: 'group-data-[selected=true]:bg-success group-data-[selected=true]:text-success-foreground' },
      warning: { box: 'group-data-[selected=true]:bg-warning group-data-[selected=true]:text-warning-foreground' },
      danger: { box: 'group-data-[selected=true]:bg-danger group-data-[selected=true]:text-danger-foreground' },
    },
    size: {
      sm: { box: 'size-4 rounded', icon: 'size-3', label: 'text-sm' },
      md: { box: 'size-5', icon: 'size-3.5', label: 'text-sm' },
      lg: { box: 'size-6', icon: 'size-4', label: 'text-base' },
    },
  },
  compoundVariants: [
    // The control lines up with the label, not with the middle of both lines
    { hasDescription: true, labelPlacement: 'end', class: { base: 'items-start' } },
    { hasDescription: true, labelPlacement: 'end', size: 'sm', class: { box: 'mt-0.5' } },
  ],
  defaultVariants: {
    color: 'primary',
    size: 'md',
    labelPlacement: 'end',
  },
})
