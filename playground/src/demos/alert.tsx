import { useState } from 'react'
import { Alert } from '@/components/alert'
import { Button } from '@/components/button'
import { boolProp, colors, defineDemo, enumProp, textProp } from '../lib/demo'

export const alertDemo = defineDemo({
  component: 'Alert',
  description: "A message about the page or a task that stays until it's dealt with. Not announced by default, set role when it must interrupt.",
  accessibility: 'The icon is hidden from screen readers. It has no role by itself. For one that appears after the page loads, set role to alert to interrupt, or to status to wait its turn.',
  props: {
    variant: enumProp(['solid', 'faded', 'outline'], 'faded'),
    color: enumProp(colors, 'default', { initial: 'warning' }),
    title: textProp('', { initial: 'Update available', type: 'ReactNode' }),
    description: textProp('', { initial: 'A new version is ready to install.', type: 'ReactNode' }),
    icon: boolProp(true, { type: 'IconData | ReactNode', code: (on) => (on ? null : 'icon={null}') }),
    onClose: boolProp(false, { initial: true, type: '() => void', code: (on) => (on ? 'onClose={() => setIsVisible(false)}' : null) }),
  },
  exampleLayout: 'stack',
  Preview: function AlertPreview({ values }) {
    const [isVisible, setIsVisible] = useState(true)
    if (!isVisible) {
      return (
        <Button variant="light" onPress={() => setIsVisible(true)}>
          Show alert again
        </Button>
      )
    }
    return (
      <Alert
        title={values.title}
        description={values.description || undefined}
        variant={values.variant}
        color={values.color}
        icon={values.icon ? undefined : null}
        onClose={values.onClose ? () => setIsVisible(false) : undefined}
        className="w-md max-w-full"
      />
    )
  },
})
