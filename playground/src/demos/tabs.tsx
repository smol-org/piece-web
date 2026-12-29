import { useState } from 'react'
import { Tabs } from '@/components/tabs'
import { boolProp, defineDemo, enumProp, threeSizes } from '../lib/demo'

const few = [
  { key: 'overview', title: 'Overview', content: 'A quick summary of the project, its goals, and current status.' },
  { key: 'activity', title: 'Activity', content: 'A feed of recent changes, comments, and events.' },
  { key: 'settings', title: 'Settings', content: 'Configure notifications, permissions, and integrations.' },
]

const many = ['server.properties', 'ops.json', 'whitelist.json', 'bukkit.yml', 'spigot.yml', 'paper-global.yml', 'eula.txt'].map((name) => ({
  key: name,
  title: name,
  content: `What's in ${name}.`,
}))

export const tabsDemo = defineDemo({
  component: 'Tabs',
  description: 'Switches between views of the same thing, like the settings of one server. Not for moving between pages. Tabs that do not fit scroll sideways.',
  hook: 'useTabList',
  accessibility:
    "With onClose, Delete closes the focused tab. The close mark is for the pointer only, since a tab can't hold a button, so offer closing somewhere else too.",
  props: {
    variant: enumProp(['solid', 'underline'], 'solid'),
    size: enumProp(threeSizes, 'md'),
    orientation: enumProp(['horizontal', 'vertical'], 'horizontal'),
    isDisabled: boolProp(),
    onClose: boolProp(false, { type: '(key: Key) => void', code: (value) => (value ? 'onClose={closeTab}' : null) }),
    hasMany: boolProp(false, { demoOnly: true, label: 'More than fit' }),
  },
  code: (values) =>
    `<Tabs${values.variant !== 'solid' ? ` variant="${values.variant}"` : ''}${values.size !== 'md' ? ` size="${values.size}"` : ''}${values.orientation !== 'horizontal' ? ` orientation="${values.orientation}"` : ''}${values.isDisabled ? ' isDisabled' : ''}${values.onClose ? ' onClose={closeTab}' : ''}\n  items={[\n    { key: 'overview', title: 'Overview', content: <>...</> },\n    ...\n  ]}\n/>`,
  Preview: function TabsPreview({ values }) {
    const [closed, setClosed] = useState<ReadonlySet<unknown>>(new Set())
    const items = (values.hasMany ? many : few).filter(({ key }) => !closed.has(key))
    return (
      <div className="w-80">
        <Tabs
          key={String(values.hasMany)}
          aria-label="Project"
          variant={values.variant}
          size={values.size}
          orientation={values.orientation}
          isDisabled={values.isDisabled}
          items={items}
          onClose={values.onClose ? (key) => setClosed((current) => new Set(current).add(key)) : undefined}
        />
      </div>
    )
  },
})
