import { tv } from 'tailwind-variants'

export const commandPalette = tv({
  slots: {
    backdrop: 'items-start justify-center px-6 pt-[15vh]',
    base: [
      'max-h-[70vh] w-150 max-w-full gap-0 overflow-hidden rounded-xl border border-border p-0',
      // Opens like a popover: fade over 250ms, scale from 0.97 over 200ms, out quint.
      'transition-[opacity,scale] duration-[250ms,200ms] ease-out-quint',
      'starting:opacity-0 motion-safe:starting:scale-97',
      'data-[exiting=true]:opacity-0 motion-safe:data-[exiting=true]:scale-97',
      'data-[exiting=true]:duration-150 data-[exiting=true]:ease-in-quint',
    ],
    field: 'flex h-12 shrink-0 items-center gap-3 border-b border-border px-4',
    fieldIcon: 'shrink-0 text-foreground/40',
    input: 'h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-foreground/40',
    list: 'scrollbar flex max-h-95 min-h-0 flex-1 flex-col overflow-y-auto p-1.5 outline-none',
    sectionHeading: 'block px-2.5 pt-2.5 pb-1 text-xs font-medium text-foreground/50 first:pt-1',
    group: 'flex flex-col',
    option: [
      'group/option relative flex h-8 shrink-0 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground outline-none',
      'data-[focused=true]:bg-content3',
      "before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 before:content-['']",
      'data-[focused=true]:before:opacity-100',
    ],
    optionIcon: 'flex size-6 shrink-0 items-center justify-center text-foreground/50 group-data-[focused=true]/option:text-foreground',
    optionIconTile: 'rounded-sm border border-border bg-content2',
    optionLabel: 'min-w-0 flex-1 truncate',
    match: 'font-semibold text-primary',
    optionGroup: 'shrink-0 text-xs text-foreground/50',
    empty: 'py-7 text-center text-sm text-foreground/50',
    footer: 'flex h-8.5 shrink-0 items-center gap-3.5 border-t border-border px-3 text-xs text-foreground/50',
    hint: 'flex items-center gap-1.5',
  },
})

export type CommandPaletteStyles = ReturnType<typeof commandPalette>
