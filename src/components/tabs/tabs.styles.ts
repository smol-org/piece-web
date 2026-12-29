import { tv } from 'tailwind-variants'
import { glideMotion } from '@/styles/motion'

export const tabs = tv({
  slots: {
    base: 'flex min-w-0 flex-col gap-3',
    tabList: 'relative inline-flex items-center gap-1',
    highlight: ['absolute', glideMotion],
    tab: [
      'relative flex cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap text-foreground/60 outline-none transition-colors',
      'data-[hover=true]:text-foreground',
      'data-[selected=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40',
    ],
    close: '-mr-1 flex size-4 shrink-0 items-center justify-center rounded-sm text-foreground/50 transition-colors duration-150 data-[hover=true]:bg-foreground/10 data-[hover=true]:text-foreground',
    // Tabs used as a plain switch have no content, and an empty panel would still take the gap
    panel: 'text-sm text-foreground/70 outline-none empty:hidden',
  },
  variants: {
    size: {
      sm: { tab: 'px-2.5 text-sm' },
      md: { tab: 'px-3 text-sm' },
      lg: { tab: 'px-4 text-base' },
    },
    variant: {
      solid: {
        tabList: 'rounded-lg bg-content2 p-1',
        highlight: 'rounded-md bg-content1 shadow-sm dark:bg-content3',
        tab: 'rounded-md',
      },
      underline: {
        tabList: 'gap-4 border-border',
        highlight: 'border-primary',
        // Inset, a scrolling list would cut off a ring around the tab
        tab: 'rounded-none border-transparent data-[focus-visible=true]:ring-inset',
      },
    },
    orientation: {
      horizontal: {
        tabList: [
          'max-w-full overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          'data-[overflow=start]:mask-l-from-[calc(100%-2rem)] data-[overflow=end]:mask-r-from-[calc(100%-2rem)]',
          'data-[overflow=both]:mask-x-from-[calc(100%-2rem)]',
        ],
        tab: 'shrink-0',
      },
      vertical: {
        base: 'flex-row items-start',
        tabList: 'flex-col items-stretch',
        tab: 'justify-start',
      },
    },
  },
  compoundVariants: [
    // With the list's padding these end up as tall as a Button of the same size
    { variant: 'solid', size: 'sm', class: { tab: 'h-6' } },
    { variant: 'solid', size: 'md', class: { tab: 'h-8' } },
    { variant: 'solid', size: 'lg', class: { tab: 'h-10' } },
    { variant: 'underline', size: 'sm', class: { tab: 'py-1' } },
    { variant: 'underline', size: ['md', 'lg'], class: { tab: 'py-1.5' } },
    { variant: 'solid', orientation: 'horizontal', class: { tabList: 'self-start' } },
    { variant: 'underline', orientation: 'horizontal', class: { tabList: 'border-b', highlight: 'border-b-2', tab: 'border-b-2 pb-2' } },
    { variant: 'underline', orientation: 'vertical', class: { tabList: 'gap-1 border-r', highlight: 'border-r-2', tab: 'border-r-2 pr-4' } },
  ],
  defaultVariants: {
    size: 'md',
    variant: 'solid',
    orientation: 'horizontal',
  },
})
