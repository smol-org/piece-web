import { tv } from 'tailwind-variants'
import { fieldBox, fieldVariant } from '@/styles/field'

export const combobox = tv({
  slots: {
    inputWrapper: [
      'flex items-center gap-2 px-3',
      ...fieldBox,
    ],
    input: 'autofill-plain w-full bg-transparent text-foreground outline-none placeholder:text-foreground/40',
    spinner: 'shrink-0 text-foreground/50',
    trigger: 'flex h-full shrink-0 cursor-pointer items-center outline-none',
    triggerIcon: 'shrink-0 text-foreground/50 transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[open=true]:rotate-180',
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
