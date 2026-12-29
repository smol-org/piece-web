import { useState } from 'react'
import { FileIcon, FolderIcon } from '@/icons'
import { Icon } from '@/components/icon'
import { Tree } from '@/components/tree'
import type { TreeItem } from '@/components/tree'
import { boolProp, defineDemo } from '../lib/demo'

const file = (key: string, title: string): TreeItem => ({ key, title, icon: FileIcon })
const folder = (key: string, title: string, rest: Partial<TreeItem>): TreeItem => ({
  key,
  title,
  icon: <Icon icon={FolderIcon} size={15} className="text-primary" />,
  ...rest,
})

const regions = [file('r.0.0', 'r.0.0.mca'), file('r.0.1', 'r.0.1.mca')]

export const treeDemo = defineDemo({
  component: 'Tree',
  description: 'Nested items that open and close, like a file tree. Children can be there from the start or come in when their item opens.',
  hook: 'useTree',
  accessibility: 'One tab stop. Up and down move, right opens or steps in, left closes or steps out, Enter picks, and typing jumps to a name.',
  props: {
    isLoading: boolProp(false, { demoOnly: true, label: 'Slow loading' }),
    error: boolProp(false, { demoOnly: true, label: 'Loading fails' }),
  },
  code: () =>
    `<Tree\n  aria-label="Files"\n  items={[\n    { key: 'config', title: 'config', children: [{ key: 'server', title: 'server.toml' }] },\n    { key: 'world', title: 'world', hasChildren: true, isLoading },\n    { key: 'eula', title: 'eula.txt' },\n  ]}\n  selectedKey={selected}\n  onSelectionChange={setSelected}\n  onExpandedChange={loadOpened}\n/>`,
  Preview: ({ values }) => <TreePreview key={String(values.error)} isSlow={values.isLoading} fails={values.error} />,
})

function TreePreview({ isSlow, fails }: { isSlow: boolean; fails: boolean }) {
  const [world, setWorld] = useState<Partial<TreeItem>>({ hasChildren: true })

  function loadOpened(keys: Set<unknown>) {
    if (!keys.has('world') || world.children || world.isLoading) return
    setWorld({ hasChildren: true, isLoading: true })
    setTimeout(() => setWorld(fails ? { hasChildren: true, error: 'Could not read this folder' } : { children: regions }), isSlow ? 3000 : 600)
  }

  const items = [
    folder('config', 'config', {
      children: [folder('mods', 'mods', { children: [file('lithium', 'lithium.toml')] }), file('server', 'server.toml')],
    }),
    folder('logs', 'logs', { children: [] }),
    folder('world', 'world', world),
    file('eula', 'eula.txt'),
    { ...file('jar', 'server.jar'), isDisabled: true },
  ]

  return <Tree aria-label="Files" items={items} defaultExpandedKeys={['config']} defaultSelectedKey="server" onExpandedChange={loadOpened} className="w-64" />
}
