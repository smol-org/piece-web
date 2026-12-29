import { tv } from 'tailwind-variants'
import { fieldBox, fieldVariant } from '@/styles/field'

export const select = tv({
  slots: {
    frame: [
      'relative flex w-full items-center justify-between gap-2 px-3',
      ...fieldBox,
    ],
    // Covers the frame, so the chips and clear button can sit beside it instead of inside a button
    trigger: 'absolute inset-0 cursor-pointer rounded-[inherit] outline-none',
    value: 'pointer-events-none relative min-w-0 flex-1 truncate text-left text-foreground data-[placeholder=true]:text-foreground/40',
    chips: 'pointer-events-none relative min-w-0 flex-1 [&_button]:pointer-events-auto',
    actions: 'relative flex shrink-0',
    spinner: 'pointer-events-none relative shrink-0 text-foreground/50',
    triggerIcon: 'pointer-events-none relative shrink-0 text-foreground/50 transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[open=true]:rotate-180',
  },
  variants: {
    variant: {
      flat: { frame: fieldVariant.flat },
      'flat-strong': { frame: fieldVariant['flat-strong'] },
      faded: { frame: fieldVariant.faded },
      outline: { frame: fieldVariant.outline },
      underline: { frame: fieldVariant.underline },
    },
    size: {
      sm: { frame: 'h-8 rounded-md text-sm' },
      md: { frame: 'h-10 rounded-lg text-sm' },
      lg: { frame: 'h-12 rounded-lg text-base' },
    },
    radius: {
      none: { frame: 'rounded-none' },
      sm: { frame: 'rounded-sm' },
      md: { frame: 'rounded-md' },
      lg: { frame: 'rounded-lg' },
      xl: { frame: 'rounded-xl' },
      full: { frame: 'rounded-full' },
    },
    hasChips: {
      true: { frame: 'h-auto' },
    },
  },
  compoundVariants: [
    { hasChips: true, size: 'sm', class: { frame: 'min-h-8 py-0.5' } },
    { hasChips: true, size: 'md', class: { frame: 'min-h-10 py-1.5' } },
    { hasChips: true, size: 'lg', class: { frame: 'min-h-12 py-2' } },
    { hasChips: true, variant: ['flat', 'flat-strong', 'faded', 'outline'], class: { frame: 'pl-1.5' } },
  ],
  defaultVariants: {
    variant: 'flat',
    size: 'md',
    radius: 'lg',
  },
})
