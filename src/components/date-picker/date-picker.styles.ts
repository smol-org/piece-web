import { tv } from 'tailwind-variants'
import { fieldBox, fieldButtonHover, fieldVariant } from '@/styles/field'
import { popoverMotion } from '@/styles/motion'

export const datePicker = tv({
  slots: {
    inputWrapper: [
      'flex items-center gap-2 px-3',
      ...fieldBox,
    ],
    segmentGroup: 'flex flex-1 items-center',
    segment: [
      'rounded px-0.5 text-foreground tabular-nums outline-none',
      'data-[placeholder=true]:not-data-[focused=true]:text-foreground/40',
      'data-[focused=true]:bg-primary data-[focused=true]:text-primary-foreground',
    ],
    triggerButton: [
      'flex shrink-0 items-center justify-center rounded-md p-1 text-foreground/50 outline-none transition-colors',
      fieldButtonHover,
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
    popover: ['z-50 rounded-lg border border-border bg-content1 p-1 shadow-lg outline-none', ...popoverMotion],
  },
  variants: {
    variant: {
      flat: { inputWrapper: fieldVariant.flat },
      'flat-strong': { inputWrapper: fieldVariant['flat-strong'] },
      faded: { inputWrapper: fieldVariant.faded },
      outline: { inputWrapper: fieldVariant.outline },
    },
    size: {
      sm: { inputWrapper: 'h-8 text-sm' },
      md: { inputWrapper: 'h-10 text-sm' },
      lg: { inputWrapper: 'h-12 text-base' },
    },
    radius: {
      none: { inputWrapper: 'rounded-none' },
      sm: { inputWrapper: 'rounded-sm' },
      md: { inputWrapper: 'rounded-md' },
      lg: { inputWrapper: 'rounded-lg' },
      xl: { inputWrapper: 'rounded-xl' },
      full: { inputWrapper: 'rounded-full' },
    },
  },
  defaultVariants: {
    variant: 'flat',
    size: 'md',
    radius: 'lg',
  },
})
