import { tv } from 'tailwind-variants'

// Where a toast sits comes from the region as --toast-* variables, so the classes can start and
// end the enter and exit motion from there.
export const toast = tv({
  slots: {
    // Above dialogs: an error from inside one has to be readable
    region: 'fixed z-60 w-[calc(100%-2rem)] max-w-sm outline-none',
    base: [
      'absolute inset-x-0 overflow-hidden rounded-lg border border-border bg-content1 shadow-lg outline-none',
      'translate-y-(--toast-y) scale-(--toast-scale) opacity-(--toast-opacity)',
      'transition-[opacity,scale,translate,height] duration-300 ease-out-cubic motion-reduce:transition-opacity',
      'starting:opacity-0 motion-safe:starting:translate-y-(--toast-away) motion-safe:starting:scale-96',
      'data-[exiting=true]:pointer-events-none data-[exiting=true]:opacity-0',
      'motion-safe:data-[exiting=true]:translate-y-(--toast-away) motion-safe:data-[exiting=true]:scale-96',
      'data-[exiting=true]:duration-160 data-[exiting=true]:ease-in-cubic',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
    ],
    row: 'flex items-center gap-3 py-3 pr-3 pl-4 transition-opacity duration-150 data-[covered=true]:opacity-0',
    icon: 'flex size-5 shrink-0 items-center justify-center',
    content: 'flex min-w-0 flex-1 flex-col gap-0.5 wrap-break-word',
    title: 'text-sm font-medium text-foreground',
    description: 'text-sm text-foreground/60',
    closeButton: [
      'flex shrink-0 rounded-md p-1 text-foreground/50 transition-colors',
      'data-[hover=true]:bg-content2 data-[hover=true]:text-foreground',
      'outline-none data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
  },
  variants: {
    placement: {
      top: { region: 'top-4 left-1/2 -translate-x-1/2' },
      'top-start': { region: 'top-4 left-4' },
      'top-end': { region: 'top-4 right-4' },
      bottom: { region: 'bottom-4 left-1/2 -translate-x-1/2' },
      'bottom-start': { region: 'bottom-4 left-4' },
      'bottom-end': { region: 'right-4 bottom-4' },
    },
    // The pile shrinks toward the edge that peeks out
    edge: {
      top: { base: 'top-0 origin-bottom' },
      bottom: { base: 'bottom-0 origin-top' },
    },
    color: {
      default: { icon: 'text-foreground/60' },
      primary: { icon: 'text-primary' },
      secondary: { icon: 'text-secondary' },
      success: { icon: 'text-success' },
      warning: { icon: 'text-warning' },
      danger: { icon: 'text-danger' },
    },
  },
  defaultVariants: {
    placement: 'bottom-end',
    edge: 'bottom',
    color: 'default',
  },
})
