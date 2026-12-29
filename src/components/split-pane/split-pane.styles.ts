import { tv } from 'tailwind-variants'

export const splitPane = tv({
  slots: {
    base: 'flex size-full',
    pane: 'min-h-0 min-w-0 overflow-hidden',
    divider: [
      'relative z-10 shrink-0 touch-none bg-border outline-none transition-colors duration-150',
      'data-[hover=true]:bg-foreground/40 data-[dragging=true]:bg-foreground/40',
      'data-[focus-visible=true]:bg-focus data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      // The line is 1px, this is the wider strip around it that can be grabbed
      'before:absolute',
    ],
  },
  variants: {
    orientation: {
      horizontal: { divider: 'w-px cursor-col-resize before:inset-y-0 before:-inset-x-1' },
      vertical: { base: 'flex-col', divider: 'h-px cursor-row-resize before:inset-x-0 before:-inset-y-1' },
    },
    isSized: {
      true: { pane: 'shrink-0' },
      false: { pane: 'flex-1' },
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})
