import { Breadcrumbs } from '@/components/breadcrumbs'
import { Chip } from '@/components/chip'
import { Reveal, RevealText } from '@/components/reveal'
import type { DemoEntry } from '../demos'
import type { Demo } from '../lib/demo'
import { routeHref } from '../lib/use-hash-route'
import { ExampleSection, exampleTitles } from './example-section'
import type { PageSection } from './on-this-page'
import { PlaygroundCard } from './playground-card'
import { PropsTable } from './props-table'
import { SectionHeading } from './section-heading'

export function pageSections(demo: Demo): PageSection[] {
  return [
    { id: 'playground', label: 'Playground' },
    ...demo.examples.map((name) => ({ id: name, label: exampleTitles[name] ?? name })),
    { id: 'accessibility', label: 'Accessibility' },
    { id: 'props', label: 'Props' },
  ]
}

interface DocPageProps {
  entry: DemoEntry
  groupHome: string
  previous?: DemoEntry
  next?: DemoEntry
}

export function DocPage({ entry, groupHome, previous, next }: DocPageProps) {
  const { demo } = entry
  const folder = entry.slug

  return (
    <article>
      <Breadcrumbs
        items={[
          { key: 'group', title: entry.group, href: routeHref(groupHome) },
          { key: entry.slug, title: entry.name },
        ]}
      />
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        <RevealText text={entry.name} />
      </h1>
      <Reveal index={1}>
        <p className="mt-3 max-w-2xl text-lg text-foreground/60">{demo.description}</p>
      </Reveal>
      <Reveal index={2}>
        <div className="mt-5 flex flex-wrap gap-2">
          {demo.hook ? (
            <Chip size="sm" variant="faded">
              react-aria {demo.hook}
            </Chip>
          ) : null}
          <Chip size="sm" variant="faded">
            src/components/{folder}
          </Chip>
        </div>
      </Reveal>
      <Reveal index={3} className="mt-8 block">
        <PlaygroundCard demo={demo} />
      </Reveal>

      {demo.examples.map((name) => (
        <ExampleSection key={name} demo={demo} propName={name} />
      ))}

      <SectionHeading id="accessibility">Accessibility</SectionHeading>
      <p className="mt-1.5 max-w-2xl text-foreground/70">
        {demo.hook ? `Keyboard, focus and screen reader behavior come from react-aria's ${demo.hook}.` : null} {demo.accessibility}
      </p>

      <SectionHeading id="props" description="The props you can try above. Every component also takes className, merged last.">
        Props
      </SectionHeading>
      <PropsTable demo={demo} />

      <nav aria-label="Previous and next" className="mt-16 grid grid-cols-2 gap-4">
        {previous ? <PagerLink entry={previous} label="Previous" /> : <span />}
        {next ? <PagerLink entry={next} label="Next" alignEnd /> : null}
      </nav>
    </article>
  )
}

function PagerLink({ entry, label, alignEnd }: { entry: DemoEntry; label: string; alignEnd?: boolean }) {
  return (
    <a
      href={routeHref(entry.slug)}
      className={`rounded-xl border border-border px-4 py-3.5 transition-colors duration-150 hover:border-primary ${alignEnd ? 'text-right' : ''}`}
    >
      <span className="block text-sm text-foreground/60">{label}</span>
      <span className="font-semibold">{entry.name}</span>
    </a>
  )
}
