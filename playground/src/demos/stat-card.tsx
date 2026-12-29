import { ChipIcon } from '@/icons'
import { Progress } from '@/components/progress'
import { Sparkline } from '@/components/sparkline'
import { StatCard } from '@/components/stat-card'
import { boolProp, defineDemo, enumProp, textProp } from '../lib/demo'

export const statCardDemo = defineDemo({
  component: 'StatCard',
  description: "One number and how it changed, like members this week. There's room for a small chart under it.",
  accessibility: 'Read as text, label first. The icon is hidden from screen readers.',
  props: {
    label: textProp('', { initial: 'CPU usage', type: 'ReactNode' }),
    value: textProp('', { initial: '23.4%', type: 'ReactNode' }),
    description: textProp('', { initial: 'of 8 cores', type: 'ReactNode' }),
    delta: textProp('', { initial: '+4.1% vs last hour', type: 'ReactNode' }),
    trend: enumProp(['up', 'down', 'neutral'], 'neutral', { initial: 'up' }),
    upIsGood: boolProp(true, { initial: false }),
    icon: boolProp(false, { initial: true, type: 'IconData | ReactNode', code: (on) => (on ? 'icon={ChipIcon}' : null) }),
    chart: enumProp(['none', 'sparkline', 'meter'], 'none', {
      initial: 'sparkline',
      type: 'ReactNode',
      code: (chart) => (chart === 'sparkline' ? 'chart={<Sparkline data={samples} />}' : chart === 'meter' ? 'chart={<Progress value={23} />}' : null),
    }),
  },
  examples: ['trend'],
  Preview: ({ values }) => (
    <StatCard
      className="w-72"
      label={values.label}
      value={values.value}
      description={values.description || undefined}
      delta={values.delta || undefined}
      trend={values.trend}
      upIsGood={values.upIsGood}
      icon={values.icon ? ChipIcon : undefined}
      chart={
        values.chart === 'sparkline' ? (
          <Sparkline aria-label="CPU trend" data={[12, 18, 15, 22, 19, 25, 21, 28, 24, 23]} max={100} height={36} />
        ) : values.chart === 'meter' ? (
          <Progress aria-label="CPU" value={23} size="sm" />
        ) : undefined
      }
    />
  ),
})
