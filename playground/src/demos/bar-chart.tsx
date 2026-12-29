import { useMemo } from 'react'
import { BarChart } from '@/components/bar-chart'
import { boolProp, colors, defineDemo, enumProp } from '../lib/demo'

function randomCounts(length: number, withZeros: boolean) {
  return Array.from({ length }, (_, index) => (withZeros && index % 5 === 2 ? 0 : Math.round(20 + Math.random() * 180)))
}

const days = Array.from({ length: 14 }, (_, index) =>
  new Date(Date.UTC(2026, 9, 21 + index)).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
)

export const barChartDemo = defineDemo({
  component: 'BarChart',
  description: 'Counts over a short run of days or hours, with a scale and the highest and last value written out. Hover a bar to read the others.',
  accessibility: 'Read as one picture named by its aria-label. Every value is also in a table that only screen readers see.',
  props: {
    color: enumProp(colors, 'primary'),
    emptyDays: boolProp(false, { demoOnly: true, label: 'Some empty days' }),
  },
  code: (values) =>
    `<BarChart\n  aria-label="Commands per day"\n  data={counts}\n  labels={days}${values.color !== 'primary' ? `\n  color="${values.color}"` : ''}\n  formatValue={(v) => \`\${v} commands\`}\n/>`,
  Preview: function BarChartPreview({ values }) {
    const data = useMemo(() => randomCounts(14, values.emptyDays), [values.emptyDays])
    return (
      <div className="w-120 max-w-full rounded-xl border border-border bg-content1 p-4">
        <p className="mb-4 text-sm font-medium">Commands per day</p>
        <BarChart aria-label="Commands per day, last 14 days" data={data} labels={days} color={values.color} formatValue={(value) => `${value} commands`} />
      </div>
    )
  },
})
