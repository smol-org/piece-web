import { ServerStackIcon } from '@/icons'
import { Button } from '@/components/button'
import { EmptyState } from '@/components/empty-state'
import { boolProp, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const emptyStateDemo = defineDemo({
  component: 'EmptyState',
  description: "What to show when there's nothing yet, with the action that fixes it.",
  accessibility: 'The title is plain text, not a heading. The icon is hidden from screen readers.',
  props: {
    size: enumProp(threeSizes, 'md'),
    title: textProp('', { initial: 'No servers yet' }),
    description: textProp('', { initial: 'Create your first server to get started.' }),
    actions: boolProp(false, { initial: true, type: 'ReactNode', code: (on) => (on ? 'actions={<Button color="primary">Create server</Button>}' : null) }),
  },
  examples: [],
  code: (values) =>
    `<EmptyState${values.size !== 'md' ? `\n  size="${values.size}"` : ''}\n  icon={ServerStackIcon}\n  title="${values.title}"${values.description ? `\n  description="${values.description}"` : ''}${values.actions ? '\n  actions={<Button color="primary">Create server</Button>}' : ''}\n/>`,
  Preview: ({ values }) => (
    <EmptyState
      size={values.size}
      icon={ServerStackIcon}
      title={values.title}
      description={values.description || undefined}
      actions={values.actions ? <Button color="primary">Create server</Button> : undefined}
    />
  ),
})
