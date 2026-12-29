import { useMemo } from 'react'
import { LineChart } from '@/components/line-chart'
import { boolProp, colors, defineDemo, enumProp } from '../lib/demo'

function randomSeries(length: number, hasGap: boolean) {
  let value = 40
  return Array.from({ length }, (_, index) => {
    value = Math.max(5, Math.min(95, value + (Math.random() - 0.5) * 20))
    return hasGap && index > 24 && index < 32 ? null : value
  })
}

const times = Array.from({ length: 60 }, (_, index) => `15:${String(index).padStart(2, '0')}`)

export const lineChartDemo = defineDemo({
  component: 'LineChart',
  description: 'One measure over time, with a scale and gaps for when there was nothing to measure. Hover it to read a value.',
  accessibility: 'Read as one picture named by its aria-label. Every value is also in a table that only screen readers see.',
  props: {
    color: enumProp(colors, 'primary'),
    hasGap: boolProp(true, { demoOnly: true, label: 'A gap' }),
  },
  code: (values) =>
    `<LineChart\n  aria-label="CPU usage, last hour"\n  data={samples}\n  labels={times}\n  axisLabels={['15:00', '15:30', '15:59']}${values.color !== 'primary' ? `\n  color="${values.color}"` : ''}\n  max={100}\n  formatValue={(v) => \`\${Math.round(v)}%\`}\n/>`,
  Preview: function LineChartPreview({ values }) {
    const data = useMemo(() => randomSeries(times.length, values.hasGap), [values.hasGap])
    return (
      <div className="w-120 max-w-full rounded-xl border border-border bg-content1 p-4">
        <p className="mb-4 text-sm font-medium">CPU usage</p>
        <LineChart
          aria-label="CPU usage, last hour"
          data={data}
          labels={times}
          axisLabels={['15:00', '15:30', '15:59']}
          color={values.color}
          max={100}
          formatValue={(value) => `${Math.round(value)}%`}
        />
      </div>
    )
  },
})
