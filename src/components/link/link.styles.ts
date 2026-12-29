import { tv } from 'tailwind-variants'

export const link = tv({
  base: [
    'inline-flex items-center gap-1 text-primary underline-offset-4 outline-none transition-colors',
    'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:rounded-sm',
    'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
  ],
  variants: {
    size: {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    },
    underline: {
      none: '',
      always: 'underline',
      hover: 'data-[hover=true]:underline',
    },
  },
  defaultVariants: {
    size: 'md',
    underline: 'hover',
  },
})
