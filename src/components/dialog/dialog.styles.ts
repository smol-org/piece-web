import { tv } from 'tailwind-variants'
import { backdropMotion, pressPopSmall } from '@/styles/motion'

// The parts Modal and Drawer share. Each adds its own placement, size and motion to backdrop and base.
export const dialog = tv({
  slots: {
    backdrop: [
      'fixed inset-0 z-50 flex bg-background/60 backdrop-blur-sm',
      ...backdropMotion,
      // Motion never blocks input: a closing dialog lets clicks through.
      'data-[exiting=true]:pointer-events-none',
    ],
    base: 'relative flex flex-col gap-1 bg-content1 p-6 shadow-xl',
    header: 'pr-8 text-lg font-semibold text-foreground',
    description: 'mt-0.5 pb-2 text-sm font-normal text-foreground/60',
    // The body scrolls so a tall dialog keeps its title and close button on screen. It reaches 4px
    // past its content, or it would cut the focus ring off a field as wide as the dialog.
    body: 'scrollbar -m-1 min-h-0 flex-1 overflow-y-auto p-1 text-sm text-foreground/70',
    errorMessage: 'pt-2 text-sm text-danger',
    footer: 'flex items-center justify-end gap-2 pt-2',
    closeButton: [
      'absolute top-4 right-4 rounded-md p-1 text-foreground/50 outline-none transition-colors duration-150',
      'data-[hover=true]:bg-content2 data-[hover=true]:text-foreground',
      ...pressPopSmall,
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
    ],
  },
})
