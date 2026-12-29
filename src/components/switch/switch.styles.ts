import { tv } from 'tailwind-variants'

export const switchStyles = tv({
  slots: {
    base: 'group relative inline-flex cursor-pointer items-center gap-2 select-none data-[disabled=true]:cursor-not-allowed',
    track: [
      'flex shrink-0 items-center rounded-full bg-content3 p-0.5 transition-colors duration-150',
      'group-data-[hover=true]:bg-content3/80',
      'group-data-[focus-visible=true]:ring-2 group-data-[focus-visible=true]:ring-focus group-data-[focus-visible=true]:ring-offset-2 group-data-[focus-visible=true]:ring-offset-background',
      'group-data-[disabled=true]:opacity-50',
    ],
    thumb: [
      // The knob's slide overshoots slightly, nothing else in the library does.
      'flex items-center justify-center rounded-full bg-foreground/35 shadow transition-[translate,background-color] duration-250 ease-out-back',
      'group-data-[selected=true]:bg-thumb',
    ],
    icon: 'size-[62%] text-content3 transition-colors duration-150',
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
      default: { track: 'group-data-[selected=true]:bg-default', icon: 'group-data-[selected=true]:text-default' },
      primary: { track: 'group-data-[selected=true]:bg-primary', icon: 'group-data-[selected=true]:text-primary' },
      secondary: { track: 'group-data-[selected=true]:bg-secondary', icon: 'group-data-[selected=true]:text-secondary' },
      success: { track: 'group-data-[selected=true]:bg-success', icon: 'group-data-[selected=true]:text-success' },
      warning: { track: 'group-data-[selected=true]:bg-warning', icon: 'group-data-[selected=true]:text-warning' },
      danger: { track: 'group-data-[selected=true]:bg-danger', icon: 'group-data-[selected=true]:text-danger' },
    },
    size: {
      sm: { track: 'h-5 w-9', thumb: 'size-4 group-data-[selected=true]:translate-x-4', label: 'text-sm' },
      md: { track: 'h-6 w-11', thumb: 'size-5 group-data-[selected=true]:translate-x-5', label: 'text-sm' },
      lg: { track: 'h-7 w-13', thumb: 'size-6 group-data-[selected=true]:translate-x-6', label: 'text-base' },
    },
  },
  compoundVariants: [
    // The control lines up with the label, not with the middle of both lines
    { hasDescription: true, labelPlacement: 'end', class: { base: 'items-start' } },
    { hasDescription: true, labelPlacement: 'end', size: ['md', 'lg'], class: { text: 'pt-0.5' } },
  ],
  defaultVariants: {
    color: 'primary',
    size: 'md',
    labelPlacement: 'end',
  },
})
