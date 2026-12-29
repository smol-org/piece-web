import { BarList } from '@/components/bar-list'
import { colors, defineDemo, enumProp } from '../lib/demo'

const items = [
  { key: 'ping', label: '/ping', value: 412 },
  { key: 'roll', label: '/roll', value: 268 },
  { key: 'userinfo', label: '/userinfo', value: 151 },
  { key: 'a-very-long-command-name', label: '/a-very-long-command-name-that-should-truncate-cleanly', value: 64 },
  { key: 'ban', label: '/ban', value: 3 },
]

export const barListDemo = defineDemo({
  component: 'BarList',
  description: 'A ranked list with a bar behind each row, like the most used commands.',
  accessibility: 'A plain list. Every row has its value in text, so nothing depends on the bars or their color.',
  props: {
    color: enumProp(colors, 'primary'),
  },
  code: (values) =>
    `<BarList\n  aria-label="Top commands"\n  items={[{ key: 'ping', label: '/ping', value: 412 }, ...]}${values.color !== 'primary' ? `\n  color="${values.color}"` : ''}\n/>`,
  Preview: ({ values }) => (
    <div className="w-80 rounded-xl border border-border bg-content1 p-4">
      <p className="mb-3 text-sm text-foreground/60">Top commands this week</p>
      <BarList aria-label="Top commands this week" items={items} color={values.color} />
    </div>
  ),
})
