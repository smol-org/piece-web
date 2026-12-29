import { tv } from 'tailwind-variants'
import { fieldBox, fieldButtonHover, fieldVariant } from '@/styles/field'

export const input = tv({
  slots: {
    inputWrapper: [
      'flex items-center gap-2 px-3',
      ...fieldBox,
    ],
    input: [
      'autofill-plain w-full bg-transparent text-foreground outline-none',
      'placeholder:text-foreground/40',
      // Edge adds its own reveal button
      '[&::-ms-reveal]:hidden',
    ],
    clearButton: ['flex shrink-0 cursor-pointer rounded-full p-0.5 text-foreground/50 transition-colors duration-150', fieldButtonHover],
    revealButton: [
      '-mr-1 flex shrink-0 rounded-md p-1 text-foreground/50 outline-none transition-colors duration-150 data-[hover=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
  },
  variants: {
    variant: {
      flat: { inputWrapper: fieldVariant.flat },
      'flat-strong': { inputWrapper: fieldVariant['flat-strong'] },
      faded: { inputWrapper: fieldVariant.faded },
      outline: { inputWrapper: fieldVariant.outline },
      underline: { inputWrapper: fieldVariant.underline },
    },
    size: {
      sm: { inputWrapper: 'h-8 rounded-md', input: 'text-sm' },
      md: { inputWrapper: 'h-10 rounded-lg', input: 'text-sm' },
      lg: { inputWrapper: 'h-12 rounded-lg', input: 'text-base' },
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
