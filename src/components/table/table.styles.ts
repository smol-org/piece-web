import { tv } from 'tailwind-variants'

export const table = tv({
  slots: {
    base: 'w-full border-collapse text-sm',
    // Once a column has a width. Otherwise it's only a hint, and one long name pushes past it.
    fixed: 'table-fixed wrap-anywhere',
    body: 'transition-opacity duration-150 data-[loading=true]:opacity-60',
    head: '',
    headerRow: '',
    columnHeader: [
      'border-b border-border px-3 py-2 text-left text-xs font-medium text-foreground/60 outline-none',
      'data-[sortable=true]:cursor-pointer data-[sortable=true]:select-none',
      'data-[hover=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
    ],
    // A plain table's header, where a button does the sorting
    sortButton: [
      'w-full cursor-pointer px-3 py-2 text-left font-medium outline-none select-none',
      'data-[hover=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
    ],
    sortIcon: [
      'inline-block size-3 shrink-0 opacity-0 transition-opacity',
      'data-[visible=true]:opacity-100',
      'data-[direction=descending]:rotate-180',
    ],
    // As narrow as the checkbox
    checkboxColumnHeader: 'w-px border-b border-border px-3 py-2 text-left outline-none',
    row: [
      'border-b border-border outline-none transition-colors last:border-b-0',
      'data-[hover=true]:bg-content2',
      'data-[selected=true]:bg-primary/10',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
      // The line moves under the open detail
      'data-[expanded=true]:border-b-0',
    ],
    cell: 'px-3 py-2 text-foreground outline-none data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
    checkboxCell: 'px-3 py-2 outline-none',
    empty: 'px-3 py-10 text-center text-foreground/50',
    // Lines the first column's title up with the text next to the buttons
    expandSpace: 'ml-6.5',
    expandButton: [
      '-my-1 mr-2 -ml-0.5 flex shrink-0 cursor-pointer rounded-md p-0.5 text-foreground/50 outline-none transition-colors duration-150',
      'data-[hover=true]:bg-foreground/10 data-[hover=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
    expandIcon: 'transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[expanded=true]:rotate-90',
    detailRow: 'border-b border-border last:border-b-0',
    detail: [
      'grid grid-rows-[1fr] ease-out-cubic motion-safe:transition-[grid-template-rows] motion-safe:duration-300',
      'motion-safe:starting:grid-rows-[0fr] motion-safe:data-[exiting=true]:grid-rows-[0fr]',
    ],
    detailContent: 'min-h-0 overflow-hidden',
  },
  variants: {
    isStriped: {
      true: { row: 'data-[odd=true]:bg-content2/50' },
    },
    isHeaderSticky: {
      true: {
        base: 'bg-background',
        head: 'bg-inherit',
        headerRow: 'bg-inherit',
        // A collapsed border scrolls away from a sticky cell, a shadow stays
        columnHeader: 'sticky top-0 z-10 border-b-0 bg-inherit shadow-[inset_0_-1px_0_var(--color-border)]',
        checkboxColumnHeader: 'sticky top-0 z-10 border-b-0 bg-inherit shadow-[inset_0_-1px_0_var(--color-border)]',
        // Moving up with the arrow keys would stop a row behind the header
        row: 'scroll-mt-9',
        cell: 'scroll-mt-9',
      },
    },
  },
  defaultVariants: {
    isStriped: false,
  },
})
