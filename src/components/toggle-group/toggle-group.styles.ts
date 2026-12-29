import { tv } from 'tailwind-variants'
import { pressPop } from '@/styles/motion'

export const toggleGroup = tv({
  slots: {
    base: 'inline-flex w-fit max-w-full divide-x divide-border overflow-hidden rounded-lg border border-border',
    item: [
      'relative flex cursor-pointer items-center justify-center font-medium whitespace-nowrap text-foreground/60 outline-none select-none',
      'transition-colors duration-150',
      ...pressPop,
      'data-[hover=true]:bg-content2 data-[hover=true]:text-foreground',
      'data-[selected=true]:bg-content3 data-[selected=true]:text-foreground',
      // Inset, the group clips its corners
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-40',
    ],
  },
  variants: {
    // With the group's border these end up as tall as a Button of the same size
    size: {
      sm: { item: 'h-7.5 gap-1.5 px-3 text-sm' },
      md: { item: 'h-9.5 gap-2 px-4 text-sm' },
      lg: { item: 'h-11.5 gap-2 px-5 text-base' },
    },
    isIconOnly: {
      true: { item: 'aspect-square px-0' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
