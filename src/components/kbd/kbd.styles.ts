import { tv } from 'tailwind-variants'

export const kbd = tv({
  slots: {
    base: 'inline-flex shrink-0 items-center gap-0.5 font-sans',
    key: [
      'inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-sm px-1',
      'border border-b-2 border-border bg-content2 font-sans text-[11px] leading-none font-medium text-foreground/60',
    ],
  },
})
