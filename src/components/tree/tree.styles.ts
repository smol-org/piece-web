import { tv } from 'tailwind-variants'

export const tree = tv({
  slots: {
    base: 'flex flex-col gap-px text-sm outline-none',
    row: [
      'cursor-pointer rounded-md text-foreground/70 outline-none transition-colors duration-150',
      'data-[hover=true]:bg-content2',
      'data-[selected=true]:bg-primary/10 data-[selected=true]:font-medium data-[selected=true]:text-foreground',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-inset',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    cell: 'flex h-8 items-center gap-1.5 pr-2',
    // Kept on items that can't open, so the icons line up
    chevronSpace: 'flex size-3.5 shrink-0',
    chevron: 'text-foreground/50 transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[expanded=true]:rotate-90',
    icon: 'flex shrink-0 text-foreground/60',
    title: 'min-w-0 flex-1 truncate',
    status: 'text-xs text-foreground/50 data-[error=true]:text-danger',
  },
})
