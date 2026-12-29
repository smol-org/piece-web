import { tv } from 'tailwind-variants'
import { fieldBox, fieldButtonHover, fieldVariant } from '@/styles/field'

export const numberInput = tv({
  slots: {
    inputWrapper: [
      'flex items-center gap-1 px-1',
      ...fieldBox,
    ],
    input: 'autofill-plain w-full bg-transparent px-2 text-center text-foreground outline-none',
    stepButton: [
      'flex shrink-0 items-center justify-center rounded-md text-foreground/60 transition-colors',
      fieldButtonHover,
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-30',
    ],
  },
  variants: {
    variant: {
      flat: { inputWrapper: fieldVariant.flat },
      'flat-strong': { inputWrapper: fieldVariant['flat-strong'] },
      faded: { inputWrapper: fieldVariant.faded },
      outline: { inputWrapper: fieldVariant.outline },
    },
    size: {
      sm: { inputWrapper: 'h-8 rounded-lg', stepButton: 'size-6', input: 'text-sm' },
      md: { inputWrapper: 'h-10 rounded-lg', stepButton: 'size-7', input: 'text-sm' },
      lg: { inputWrapper: 'h-12 rounded-lg', stepButton: 'size-8', input: 'text-base' },
    },
  },
  defaultVariants: {
    variant: 'flat',
    size: 'md',
  },
})
