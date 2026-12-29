import { tv } from 'tailwind-variants'

// The surface, sections and rows come from the shared listbox styles.
export const menu = tv({
  slots: {
    popover: 'min-w-45',
    submenu: 'data-[placement=right]:origin-top-left data-[placement=left]:origin-top-right',
    atPointer: 'data-[placement=bottom]:origin-top-left data-[placement=top]:origin-bottom-left',
    item: [
      'group/item data-[open=true]:bg-content2',
      'data-[danger=true]:text-danger data-[danger=true]:data-[focused=true]:bg-danger/10',
    ],
    leading: [
      'flex size-4 shrink-0 items-center justify-center text-foreground/60',
      'group-data-[danger=true]/item:text-current',
    ],
    mark: 'text-primary',
    shortcut: 'ml-4',
    chevron: 'ml-4 shrink-0 text-foreground/50',
  },
})

export type MenuStyles = ReturnType<typeof menu>
