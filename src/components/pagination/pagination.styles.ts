import { tv } from 'tailwind-variants'

export const pagination = tv({
  slots: {
    base: 'flex items-center gap-1',
    item: [
      'flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm font-medium text-foreground outline-none transition-colors',
      'data-[hover=true]:bg-content2',
      'data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40',
    ],
    ellipsis: 'flex h-8 min-w-8 items-center justify-center text-sm text-foreground/40',
  },
})
