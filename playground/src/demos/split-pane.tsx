import { SplitPane } from '@/components/split-pane'
import { defineDemo, enumProp } from '../lib/demo'

const sizes = {
  neither: { defaultSplit: 0.3 },
  first: { firstSize: 160 },
  second: { secondSize: 160 },
}

function Pane({ text }: { text: string }) {
  return <div className="h-full overflow-auto p-4 text-sm text-foreground/60">{text}</div>
}

export const splitPaneDemo = defineDemo({
  component: 'SplitPane',
  description:
    'Two panes with a line between them to drag. Double-click the line to put it back. Give it a height, or a parent that has one.',
  hook: 'useMove',
  accessibility: 'The line can be focused. Arrow keys move it, Home and End take it as far as it goes. It needs an aria-label that says what it resizes.',
  props: {
    orientation: enumProp(['horizontal', 'vertical'], 'horizontal'),
    keepsSize: enumProp(['neither', 'first', 'second'], 'neither', { demoOnly: true, label: 'Pane that keeps its size' }),
  },
  exampleLayout: 'stack',
  code: (values) => {
    const [name, size] = Object.entries(sizes[values.keepsSize])[0] ?? []
    const orientation = values.orientation !== 'horizontal' ? `\n  orientation="${values.orientation}"` : ''
    return `<SplitPane\n  aria-label="Resize the file list"${orientation}\n  ${name}={${size}}\n  first={<Files />}\n  second={<Editor />}\n/>`
  },
  Preview: ({ values }) => (
    <div className="h-64 w-120 max-w-full overflow-hidden rounded-xl border border-border bg-background">
      <SplitPane
        // Starts over, since the sizes are only read once
        key={`${values.orientation}-${values.keepsSize}`}
        aria-label="Resize the file list"
        orientation={values.orientation}
        first={<Pane text="Files" />}
        second={<Pane text="Editor" />}
        {...sizes[values.keepsSize]}
      />
    </div>
  ),
})
