import { tv } from 'tailwind-variants'

export const listRow = tv({
  slots: {
    base: [
      // A named group, or a Switch in the row would take its data-selected for its own
      'group/row relative flex min-h-12 items-center gap-3 rounded-lg border-t border-transparent px-3 py-2 text-sm text-foreground transition-colors duration-150',
      // The line sits on the transparent border, since a real one would curve with the corners
      'before:pointer-events-none before:absolute before:inset-x-0 before:-top-px before:h-px before:bg-border before:transition-opacity before:duration-150',
      'first:before:opacity-0 data-[hover=true]:before:opacity-0 data-[selected=true]:before:opacity-0',
      '[[data-hover=true]+&]:before:opacity-0 [[data-selected=true]+&]:before:opacity-0',
      'data-[hover=true]:bg-content2',
      'data-[selected=true]:bg-primary/10',
    ],
    // Covers the row, so endContent can sit beside it instead of inside a button
    press: [
      'absolute inset-0 cursor-pointer rounded-[inherit] outline-none',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
    ],
    icon: 'flex size-9 shrink-0 items-center justify-center rounded-md bg-content2 text-foreground/60 transition-colors duration-150 group-data-[hover=true]/row:bg-content3',
    text: 'flex min-w-0 flex-1 flex-col gap-0.5',
    title: 'truncate font-medium',
    description: 'truncate text-xs text-foreground/60',
    // Presses go through to the row, except on something that takes its own
    end: 'pointer-events-none relative flex shrink-0 items-center gap-2 [&_:is(a,button,input,label)]:pointer-events-auto',
  },
})
