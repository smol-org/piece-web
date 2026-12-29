import { Card, CardBody } from '@/components/card'
import { Reveal, RevealText } from '@/components/reveal'
import { boolProp, defineDemo, textProp } from '../lib/demo'

const sections = ['Network', 'Storage', 'Backups']

export const revealDemo = defineDemo({
  component: 'Reveal',
  description: 'Staggers a panel in when it opens: RevealText for the title, Reveal for each section. Nothing moves with reduced motion on.',
  accessibility: 'RevealText is read as one text, not letter by letter.',
  props: {
    isShown: boolProp(true, { label: 'isShown (turn on to replay)' }),
    isHorizontal: boolProp(),
    title: textProp('Settings', { demoOnly: true, label: 'Title' }),
  },
  code: (values) =>
    `<h2><RevealText text="${values.title}" isShown={${values.isShown}} /></h2>\n<Reveal index={1} isShown={${values.isShown}}${values.isHorizontal ? ' isHorizontal' : ''}>\n  <Card>...</Card>\n</Reveal>`,
  Preview: ({ values }) => (
    <div className="flex w-80 flex-col gap-3">
      <h2 className="text-2xl font-semibold">
        <RevealText text={values.title} isShown={values.isShown} />
      </h2>
      {sections.map((section, index) => (
        <Reveal key={section} index={index + 1} isShown={values.isShown} isHorizontal={values.isHorizontal}>
          <Card>
            <CardBody>{section}</CardBody>
          </Card>
        </Reveal>
      ))}
    </div>
  ),
})
