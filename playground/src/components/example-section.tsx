import { Tabs } from '@/components/tabs'
import { cn } from '@/utils/cn'
import type { Demo } from '../lib/demo'
import { CodeBlock } from './code-block'
import { SectionHeading } from './section-heading'

export const exampleTitles: Record<string, string> = {
  variant: 'Variants',
  color: 'Colors',
  size: 'Sizes',
  radius: 'Radius',
  shadow: 'Shadow',
  placement: 'Placement',
  orientation: 'Orientation',
  underline: 'Underline',
  trend: 'Trend',
}

const capitalize = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`

interface ExampleSectionProps {
  demo: Demo
  propName: string
}

export function ExampleSection({ demo, propName }: ExampleSectionProps) {
  const spec = demo.props[propName]
  if (spec?.kind !== 'enum') return null

  const examples = spec.options.map((option) => ({
    option,
    values: { ...demo.initialValues, [propName]: option, ...(demo.exampleLabel ? { [demo.exampleLabel]: capitalize(option) } : {}) },
  }))
  const code = examples.map((example) => demo.code(example.values)).join('\n')
  const isStacked = demo.exampleLayout === 'stack'

  return (
    <section>
      <SectionHeading id={propName} description={`Every ${propName} next to each other.`}>
        {exampleTitles[propName] ?? capitalize(propName)}
      </SectionHeading>
      <Tabs
        aria-label={`${capitalize(propName)} examples`}
        items={[
          {
            key: 'preview',
            title: 'Preview',
            content: (
              <div
                className={cn(
                  'flex min-h-36 justify-center gap-4 rounded-xl border border-border px-7 py-9 text-foreground',
                  isStacked ? 'flex-col items-center' : 'flex-wrap items-center',
                )}
              >
                {examples.map((example) => (
                  <div key={example.option}>{demo.render(example.values)}</div>
                ))}
              </div>
            ),
          },
          { key: 'code', title: 'Code', content: <CodeBlock code={code} className="rounded-xl" /> },
        ]}
      />
    </section>
  )
}
