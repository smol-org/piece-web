import { CircularProgress, Progress } from '@/components/progress'
import { boolProp, colors, defineDemo, enumProp, numberProp, textProp, threeSizes } from '../lib/demo'

export const progressDemo = defineDemo({
  component: 'Progress',
  description: 'How far along a task is. Indeterminate while the length is unknown. CircularProgress takes the same props.',
  hook: 'useProgressBar',
  props: {
    shape: enumProp(['linear', 'circular'], 'linear', { demoOnly: true, label: 'Shape' }),
    color: enumProp(colors, 'primary'),
    size: enumProp(threeSizes, 'md'),
    label: textProp('', { initial: 'Uploading' }),
    value: numberProp(0, 0, 100, { initial: 65, showWhen: (values) => values.isIndeterminate !== true }),
    showValueLabel: boolProp(false, { initial: true }),
    isIndeterminate: boolProp(),
  },
  exampleLayout: 'stack',
  code: (values) => {
    const tag = values.shape === 'linear' ? 'Progress' : 'CircularProgress'
    const attributes = [
      values.label && `label="${values.label}"`,
      values.isIndeterminate ? 'isIndeterminate' : `value={${values.value}}`,
      values.color !== 'primary' && `color="${values.color}"`,
      values.size !== 'md' && `size="${values.size}"`,
      values.showValueLabel && 'showValueLabel',
    ].filter(Boolean)
    return `<${tag}\n  ${attributes.join('\n  ')}\n/>`
  },
  Preview: ({ values }) => {
    const Component = values.shape === 'linear' ? Progress : CircularProgress
    return (
      <Component
        value={values.value}
        color={values.color}
        size={values.size}
        isIndeterminate={values.isIndeterminate}
        showValueLabel={values.showValueLabel}
        label={values.label || undefined}
        aria-label={values.label ? undefined : 'Progress'}
        className={values.shape === 'linear' ? 'w-64' : undefined}
      />
    )
  },
})
