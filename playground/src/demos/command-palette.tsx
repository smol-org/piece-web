import { useState } from 'react'
import { Button } from '@/components/button'
import { CommandPalette } from '@/components/command-palette'
import type { Command } from '@/components/command-palette'
import { CopyIcon, EditIcon, FolderIcon, TrashIcon } from '@/icons'
import { boolProp, defineDemo, textProp } from '../lib/demo'

export const commandPaletteDemo = defineDemo({
  component: 'CommandPalette',
  description:
    'Search for everything an app can do, opened with a key. Commands can have a group, an icon, a shortcut hint and extra words the search matches.',
  hook: 'useModalOverlay',
  accessibility: 'Up and Down move through the commands while the search keeps focus, Enter runs one and Escape closes.',
  props: {
    placeholder: textProp('Type a command'),
    hasRecent: boolProp(false, { label: 'recent', demoOnly: true }),
  },
  code: (values) => `const commands = [
  { key: 'rename', title: 'Rename file', group: 'File', icon: EditIcon, shortcut: 'f2', onAction: rename },
  { key: 'settings', title: 'Settings', group: 'App', keywords: 'preferences', onAction: openSettings },
]

<CommandPalette
  commands={commands}
  isOpen={isOpen}
  onOpenChange={setIsOpen}${values.hasRecent ? `\n  recent={['settings']}` : ''}${values.placeholder !== 'Type a command' ? `\n  placeholder="${values.placeholder}"` : ''}
/>`,
  Preview: function CommandPalettePreview({ values }) {
    const [isOpen, setIsOpen] = useState(false)
    const [lastCommand, setLastCommand] = useState<string | null>(null)
    const command = (key: string, title: string, rest: Partial<Command>): Command => ({
      key,
      title,
      onAction: () => setLastCommand(title),
      ...rest,
    })
    const commands = [
      command('rename', 'Rename file', { group: 'File', icon: EditIcon, shortcut: 'f2' }),
      command('copy', 'Copy path', { group: 'File', icon: CopyIcon, shortcut: 'secondary-c' }),
      command('delete', 'Delete file', { group: 'File', icon: TrashIcon, shortcut: 'delete' }),
      command('open', 'Open folder', { group: 'App', icon: FolderIcon, shortcut: 'secondary-o' }),
      command('settings', 'Settings', { group: 'App', keywords: 'preferences' }),
    ]
    return (
      <div className="flex flex-col items-center gap-3">
        <Button onPress={() => setIsOpen(true)}>Open palette</Button>
        <CommandPalette
          commands={commands}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          recent={values.hasRecent ? ['settings', 'rename'] : undefined}
          placeholder={values.placeholder}
        />
        {lastCommand ? <p className="text-sm text-foreground/60">Last command: {lastCommand}</p> : null}
      </div>
    )
  },
})
