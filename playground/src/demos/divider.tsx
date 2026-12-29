import { Divider } from '@/components/divider'
import { defineDemo, enumProp } from '../lib/demo'

export const dividerDemo = defineDemo({
  component: 'Divider',
  description: "A thin line between groups of content, for when space isn't enough.",
  hook: 'useSeparator',
  props: {
    orientation: enumProp(['horizontal', 'vertical'], 'horizontal'),
  },
  examples: [],
  Preview: ({ values }) =>
    values.orientation === 'horizontal' ? (
      <div className="w-64">
        <p className="mb-3 text-sm text-foreground">Section one</p>
        <Divider orientation="horizontal" />
        <p className="mt-3 text-sm text-foreground">Section two</p>
      </div>
    ) : (
      <div className="flex h-24 items-center gap-3">
        <span className="text-sm text-foreground">Left</span>
        <Divider orientation="vertical" />
        <span className="text-sm text-foreground">Right</span>
      </div>
    ),
})
