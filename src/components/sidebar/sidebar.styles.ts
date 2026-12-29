import { tv } from 'tailwind-variants'
import { pressPop } from '@/styles/motion'

export const sidebar = tv({
  slots: {
    base: 'flex h-full w-64 shrink-0 flex-col border-r border-border bg-content1 motion-safe:transition-[width] motion-safe:duration-300 motion-safe:ease-out-cubic',
    header: 'flex shrink-0 items-center gap-2 px-4 py-4',
    body: 'scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-3 py-2',
    footer: 'shrink-0 border-t border-border p-3',
    section: 'flex flex-col gap-0.5',
    sectionTitle: 'relative mb-1 px-3 text-[11px] font-semibold tracking-wide text-foreground/40 uppercase',
    item: [
      'group relative flex h-9 items-center gap-3 rounded-lg px-3 text-sm text-foreground/65 outline-none transition-colors',
      'data-[hover=true]:bg-content2 data-[hover=true]:text-foreground',
      'data-[active=true]:bg-primary/10 data-[active=true]:font-medium data-[active=true]:text-primary',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      ...pressPop,
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    itemButton: 'w-full cursor-pointer text-left',
    itemIcon: 'flex size-5 shrink-0 items-center justify-center',
    itemLabel: 'min-w-0 flex-1 truncate transition-opacity duration-150',
    itemEnd: 'ml-auto shrink-0 transition-opacity duration-150',
    groupChevron: 'text-foreground/50 transition-[rotate] duration-250 ease-out-quint will-change-[rotate] data-[expanded=true]:rotate-90',
    // Height comes from --disclosure-panel-height, which useDisclosure sets on the node
    groupPanel: 'h-(--disclosure-panel-height) overflow-hidden transition-[height] duration-300 ease-out-cubic',
    // The line runs down from the middle of the group's icon
    groupItems: 'ml-5.5 flex flex-col gap-0.5 border-l border-border py-0.5 pr-0.5 pl-2',
    groupPopover: 'flex min-w-44 flex-col gap-0.5 p-1.5',
    groupPopoverTitle: 'px-3 pt-1 pb-1.5 text-xs font-semibold text-foreground/50',
  },
  variants: {
    isCollapsed: {
      true: {
        // The item's own padding around a 20px icon, so the icons stay where they are
        base: 'w-17.25',
        header: 'justify-center overflow-hidden px-3',
        body: '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        footer: 'overflow-hidden',
        // A line in place of the words, the space stays so nothing moves up
        sectionTitle: 'overflow-hidden whitespace-nowrap text-transparent before:absolute before:inset-x-2 before:top-1/2 before:border-t before:border-border',
        item: 'overflow-hidden',
        itemLabel: 'opacity-0',
        itemEnd: 'opacity-0',
      },
    },
  },
})
