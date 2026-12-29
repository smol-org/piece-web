import { tv } from 'tailwind-variants'
import { popoverMotion } from '@/styles/motion'

// Handed to react-aria's positioning, which sets max-height inline and would win over a class.
export const listboxMaxHeight = 288

// The popup list Select, Combobox and Dropdown share.
export const listbox = tv({
  slots: {
    popover: [
      'scrollbar z-50 overflow-auto rounded-lg border border-border bg-content1 p-1 shadow-lg outline-none',
      ...popoverMotion,
    ],
    list: 'flex flex-col gap-0.5 outline-none',
    section: 'not-first:mt-1 not-first:border-t not-first:border-border not-first:pt-1',
    sectionHeading: 'block px-2 pt-1.5 pb-1 text-xs font-semibold text-foreground/50',
    group: 'flex flex-col gap-0.5',
    option: [
      'flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm text-foreground outline-none',
      'data-[focused=true]:bg-content2',
      'data-[selected=true]:font-medium',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    optionLabel: 'min-w-0 flex-1 truncate',
    optionIcon: 'shrink-0 text-primary',
    status: 'flex items-center justify-center gap-2 px-2 py-4 text-center text-sm text-foreground/50 data-[error=true]:text-danger',
    chips: 'flex min-w-0 flex-wrap gap-1',
    clearButton: [
      'flex shrink-0 cursor-pointer rounded-full p-0.5 text-foreground/50 outline-none transition-colors duration-150 data-[hover=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      'data-[hidden=true]:invisible',
    ],
  },
})

export type ListBoxStyles = ReturnType<typeof listbox>
