import { useState } from 'react'
import type { Key } from 'react-stately'
import { ContextMenu, ContextMenuTrigger } from '@/components/context-menu'
import { DropdownItem, DropdownMenu, DropdownSection } from '@/components/dropdown'
import { CopyIcon, EditIcon, FolderIcon, TrashIcon } from '@/icons'
import { defineDemo } from '../lib/demo'

export const contextMenuDemo = defineDemo({
  component: 'ContextMenu',
  description:
    'A menu at the pointer on right click. It takes the same DropdownMenu as Dropdown, so a row can share one menu between its button and a right click.',
  hook: 'useMenu',
  accessibility:
    'The menu key and Shift+F10 open it on the focused element. Not everyone finds a right click and iPhones have none, so offer the same actions in a visible place too.',
  props: {},
  examples: [],
  code: () => `<ContextMenu>
  <ContextMenuTrigger>
    <div>Right click me</div>
  </ContextMenuTrigger>
  <DropdownMenu aria-label="File actions" onAction={(key) => run(key)}>
    <DropdownItem key="rename" icon={EditIcon} shortcut="f2">Rename</DropdownItem>
    <DropdownItem key="move" icon={FolderIcon} title="Move to">
      <DropdownItem key="worlds">Worlds</DropdownItem>
      <DropdownItem key="backups">Backups</DropdownItem>
    </DropdownItem>
    <DropdownItem key="delete" icon={TrashIcon} isDanger>Delete</DropdownItem>
  </DropdownMenu>
</ContextMenu>`,
  Preview: function ContextMenuPreview() {
    const [lastAction, setLastAction] = useState<Key | null>(null)
    return (
      <div className="flex w-full flex-col items-center gap-3">
        <ContextMenu>
          <ContextMenuTrigger>
            <div role="group" aria-label="World folder" tabIndex={0} className="flex h-40 w-full max-w-md items-center justify-center rounded-lg border border-dashed border-border text-sm text-foreground/60 data-[open=true]:bg-content2">
              Right click me
            </div>
          </ContextMenuTrigger>
          <DropdownMenu aria-label="File actions" onAction={setLastAction}>
            <DropdownSection aria-label="Edit">
              <DropdownItem key="rename" icon={EditIcon} shortcut="f2">
                Rename
              </DropdownItem>
              <DropdownItem key="copy" icon={CopyIcon} shortcut="secondary-c">
                Copy path
              </DropdownItem>
              <DropdownItem key="move" icon={FolderIcon} title="Move to">
                <DropdownItem key="worlds">Worlds</DropdownItem>
                <DropdownItem key="backups">Backups</DropdownItem>
              </DropdownItem>
            </DropdownSection>
            <DropdownSection aria-label="Remove">
              <DropdownItem key="delete" icon={TrashIcon} shortcut="delete" isDanger>
                Delete
              </DropdownItem>
            </DropdownSection>
          </DropdownMenu>
        </ContextMenu>
        {lastAction ? <p className="text-sm text-foreground/60">Last action: {String(lastAction)}</p> : null}
      </div>
    )
  },
})
