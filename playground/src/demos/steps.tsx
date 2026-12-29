import { useState } from 'react'
import { Steps } from '@/components/steps'
import { boolProp, defineDemo, numberProp } from '../lib/demo'

const items = [
  { title: 'Account', description: 'Name and email' },
  { title: 'Server', description: 'Where it runs' },
  { title: 'Done' },
]

export const stepsDemo = defineDemo({
  component: 'Steps',
  description: 'Progress through a flow like a setup wizard. Done steps get a check, and can be pressed to go back when there is an onChange.',
  accessibility: 'The steps are an ordered list, and the one being worked on has aria-current.',
  props: {
    current: numberProp(0, 0, 3, { initial: 1 }),
    onChange: boolProp(false, {
      initial: true,
      type: '(index: number) => void',
      code: (on) => (on ? 'onChange={setCurrent}' : null),
    }),
  },
  code: (values) =>
    `<Steps\n  items={[\n    { title: 'Account', description: 'Name and email' },\n    { title: 'Server', description: 'Where it runs' },\n    { title: 'Done' },\n  ]}\n  current={${values.current}}${values.onChange ? '\n  onChange={setCurrent}' : ''}\n/>`,
  Preview: ({ values }) => <StepsPreview key={values.current} current={values.current} canGoBack={values.onChange} />,
})

function StepsPreview({ current: start, canGoBack }: { current: number; canGoBack: boolean }) {
  const [current, setCurrent] = useState(start)
  return <Steps aria-label="Setup" items={items} current={current} onChange={canGoBack ? setCurrent : undefined} className="w-lg max-w-full" />
}
