import { tv } from 'tailwind-variants'
import { glideMotion } from '@/styles/motion'

export const segmented = tv({
  slots: {
    base: 'relative inline-flex w-fit max-w-full items-center gap-1 rounded-lg bg-content2 p-1',
    highlight: ['absolute rounded-md bg-content1 shadow-sm dark:bg-content3', glideMotion],
    item: [
      'relative flex cursor-pointer items-center justify-center rounded-md font-medium whitespace-nowrap text-foreground/60 select-none',
      'transition-colors duration-150',
      'data-[hover=true]:text-foreground',
      'data-[selected=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-40',
    ],
  },
  variants: {
    size: {
      sm: { item: 'h-6 gap-1.5 px-2.5 text-sm' },
      md: { item: 'h-8 gap-2 px-3 text-sm' },
      lg: { item: 'h-10 gap-2 px-4 text-base' },
    },
    isIconOnly: {
      true: { item: 'px-0' },
    },
    fullWidth: {
      true: { base: 'flex w-full [&>:not([aria-hidden])]:flex-1' },
    },
  },
  compoundVariants: [
    { isIconOnly: true, size: 'sm', class: { item: 'min-w-7' } },
    { isIconOnly: true, size: 'md', class: { item: 'min-w-9' } },
    { isIconOnly: true, size: 'lg', class: { item: 'min-w-11' } },
  ],
  defaultVariants: {
    size: 'md',
  },
})
