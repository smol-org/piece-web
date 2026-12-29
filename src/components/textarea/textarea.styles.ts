import { tv } from 'tailwind-variants'
import { fieldBox, fieldVariant } from '@/styles/field'

export const textarea = tv({
  slots: {
    inputWrapper: [
      'flex items-start px-3 py-2',
      ...fieldBox,
    ],
    input: 'scrollbar autofill-plain min-h-16 w-full resize-y bg-transparent text-sm text-foreground outline-none placeholder:text-foreground/40',
  },
  variants: {
    variant: {
      flat: { inputWrapper: fieldVariant.flat },
      'flat-strong': { inputWrapper: fieldVariant['flat-strong'] },
      faded: { inputWrapper: fieldVariant.faded },
      outline: { inputWrapper: fieldVariant.outline },
    },
    radius: {
      none: { inputWrapper: 'rounded-none' },
      sm: { inputWrapper: 'rounded-sm' },
      md: { inputWrapper: 'rounded-md' },
      lg: { inputWrapper: 'rounded-lg' },
      xl: { inputWrapper: 'rounded-xl' },
    },
  },
  defaultVariants: {
    variant: 'flat',
    radius: 'lg',
  },
})
