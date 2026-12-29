import { useState } from 'react'
import type { Key } from 'react-stately'
import { Button } from '@/components/button'
import { Dropdown, DropdownItem, DropdownMenu, DropdownSection, DropdownTrigger } from '@/components/dropdown'
import { CopyIcon, EditIcon, FolderIcon, TrashIcon } from '@/icons'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

export const dropdownDemo = defineDemo({
  component: 'Dropdown',
  description: 'A menu of actions behind a button, like Rename, Move and Delete on a row. An item with a title opens a submenu.',
  hook: 'useMenu',
  accessibility: 'Arrow keys move, right opens a submenu and left closes it. Shortcuts are read out as a description, the app binds the keys.',
  props: {
    placement: enumProp(['top', 'bottom', 'left', 'right'], 'bottom'),
    icons: boolProp(true, { demoOnly: true }),
    shortcuts: boolProp(true, { demoOnly: true }),
  },
  examples: [],
  code: ({ placement, icons, shortcuts }) => {
    const extras = (icon: string, keys?: string) =>
      `${icons ? ` icon={${icon}}` : ''}${shortcuts && keys ? ` shortcut="${keys}"` : ''}`
    return `<Dropdown>
  <DropdownTrigger>
    <Button>Actions</Button>
  </DropdownTrigger>
  <DropdownMenu onAction={(key) => run(key)}${placement !== 'bottom' ? ` placement="${placement}"` : ''}>
    <DropdownSection aria-label="Edit">
      <DropdownItem key="rename"${extras('EditIcon', 'f2')}>Rename</DropdownItem>
      <DropdownItem key="duplicate"${extras('CopyIcon', 'secondary-d')} isDisabled>Duplicate</DropdownItem>
      <DropdownItem key="move"${extras('FolderIcon')} title="Move to">
        <DropdownItem key="worlds">Worlds</DropdownItem>
        <DropdownItem key="backups">Backups</DropdownItem>
      </DropdownItem>
    </DropdownSection>
    <DropdownSection aria-label="Remove">
      <DropdownItem key="delete"${extras('TrashIcon', 'delete')} isDanger>Delete</DropdownItem>
    </DropdownSection>
  </DropdownMenu>
</Dropdown>`
  },
  Preview: function DropdownPreview({ values }) {
    const [lastAction, setLastAction] = useState<Key | null>(null)
    const { icons, shortcuts } = values
    return (
      <div className="flex flex-col items-center gap-3">
        <Dropdown>
          <DropdownTrigger>
            <Button variant="outline">Actions</Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="File actions" placement={values.placement} onAction={setLastAction}>
            <DropdownSection aria-label="Edit">
              <DropdownItem key="rename" icon={icons ? EditIcon : undefined} shortcut={shortcuts ? 'f2' : undefined}>
                Rename
              </DropdownItem>
              <DropdownItem key="duplicate" icon={icons ? CopyIcon : undefined} shortcut={shortcuts ? 'secondary-d' : undefined} isDisabled>
                Duplicate
              </DropdownItem>
              <DropdownItem key="move" icon={icons ? FolderIcon : undefined} title="Move to">
                <DropdownItem key="worlds">Worlds</DropdownItem>
                <DropdownItem key="backups">Backups</DropdownItem>
              </DropdownItem>
            </DropdownSection>
            <DropdownSection aria-label="Remove">
              <DropdownItem key="delete" icon={icons ? TrashIcon : undefined} shortcut={shortcuts ? 'delete' : undefined} isDanger>
                Delete
              </DropdownItem>
            </DropdownSection>
          </DropdownMenu>
        </Dropdown>
        {lastAction ? <p className="text-sm text-foreground/60">Last action: {String(lastAction)}</p> : null}
      </div>
    )
  },
})
