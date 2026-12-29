import { tv } from 'tailwind-variants'

export const dropzone = tv({
  slots: {
    base: 'relative outline-none',
    area: [
      'flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-content2/40 p-6 text-center transition-colors',
      'group-data-[drop-target=true]:border-primary group-data-[drop-target=true]:bg-primary/5',
    ],
    label: 'text-sm font-medium text-foreground',
    description: 'text-xs text-foreground/50',
    browse: [
      'rounded-md font-medium text-primary underline-offset-2 outline-none',
      'data-[hover=true]:underline data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
    overlay: [
      'pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-xl border-2 border-dashed border-primary bg-primary/10 backdrop-blur-[1px]',
      'text-sm font-medium text-primary',
    ],
  },
  variants: {
    isDisabled: {
      true: { base: 'pointer-events-none opacity-50' },
    },
  },
})
