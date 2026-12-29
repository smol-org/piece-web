import { useEffect, useState } from 'react'
import { Sparkline } from '@/components/sparkline'
import { boolProp, colors, defineDemo, enumProp } from '../lib/demo'

function randomSeries(length: number) {
  let value = 40
  return Array.from({ length }, () => (value = Math.max(0, Math.min(100, value + (Math.random() - 0.5) * 20))))
}

export const sparklineDemo = defineDemo({
  component: 'Sparkline',
  description: 'A small trend line without axes, next to a number or in a table cell. Hover it to read a value.',
  accessibility: 'Read as one picture named by its aria-label, without the values. Put the ones that count in text next to it.',
  props: {
    color: enumProp(colors, 'primary'),
    showArea: boolProp(true),
    live: boolProp(false, { demoOnly: true, label: 'Live data' }),
  },
  code: (values) =>
    `<Sparkline\n  aria-label="CPU usage"\n  data={samples}${values.color !== 'primary' ? `\n  color="${values.color}"` : ''}${values.showArea ? '' : '\n  showArea={false}'}\n  max={100}\n  formatValue={(v) => \`\${v.toFixed(1)}%\`}\n/>`,
  Preview: function SparklinePreview({ values }) {
    const [data, setData] = useState(() => randomSeries(40))
    useEffect(() => {
      if (!values.live) return
      const id = setInterval(
        () => setData((series) => [...series.slice(1), Math.max(0, Math.min(100, (series[series.length - 1] ?? 50) + (Math.random() - 0.5) * 20))]),
        500,
      )
      return () => clearInterval(id)
    }, [values.live])
    return (
      <div className="w-80 rounded-xl border border-border bg-content1 p-4">
        <p className="mb-2 text-sm text-foreground/60">CPU usage</p>
        <Sparkline
          aria-label="CPU usage, last 40 samples"
          data={data}
          color={values.color}
          showArea={values.showArea}
          max={100}
          height={56}
          formatValue={(value) => `${value.toFixed(1)}%`}
          labels={data.map((_, index) => `${(data.length - 1 - index) * 5}s ago`)}
        />
      </div>
    )
  },
})
