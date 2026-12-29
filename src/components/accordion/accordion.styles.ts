import { tv } from 'tailwind-variants'

export const accordion = tv({
  slots: {
    base: 'flex flex-col',
    item: 'border-b border-border last:border-b-0',
    trigger: [
      'flex w-full items-center justify-between gap-2 py-4 text-left text-sm font-medium text-foreground',
      'outline-none transition-colors',
      'data-[hover=true]:text-foreground/70',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background data-[focus-visible=true]:rounded-md',
      'data-[disabled=true]:opacity-50 data-[disabled=true]:pointer-events-none',
    ],
    triggerIcon: 'shrink-0 transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[expanded=true]:rotate-180',
    // Height comes from the --disclosure-panel-height custom property that
    // react-aria's useDisclosure animates directly on the DOM node.
    panel: 'h-[var(--disclosure-panel-height)] overflow-hidden transition-[height] duration-300 ease-out-cubic',
    panelContent: 'pb-4 text-sm text-foreground/70',
  },
  variants: {
    variant: {
      light: {},
      outline: { base: 'rounded-xl border border-border px-4', item: 'border-border' },
      split: { base: 'gap-2', item: 'rounded-xl border border-border bg-content1 px-4 last:border-b' },
    },
  },
  defaultVariants: {
    variant: 'light',
  },
})
