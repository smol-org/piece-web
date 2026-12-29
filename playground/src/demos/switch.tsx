import { Switch } from '@/components/switch'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const switchDemo = defineDemo({
  component: 'Switch',
  description: 'For a setting that takes effect right away, like turning notifications on. Use a checkbox when a button confirms it later.',
  hook: 'useSwitch',
  accessibility: 'Named by its label. The description is read after it.',
  props: {
    color: enumProp(colors, 'primary'),
    size: enumProp(threeSizes, 'md'),
    label: textProp('Enable notifications', { isChildren: true }),
    description: textProp('', { initial: 'Sent when a server stops or a backup fails.', type: 'ReactNode' }),
    labelPlacement: enumProp(['end', 'start'], 'end'),
    defaultSelected: boolProp(false, { initial: true }),
    isDisabled: boolProp(),
  },
  Preview: ({ values }) => (
    <Switch
      key={String(values.defaultSelected)}
      color={values.color}
      size={values.size}
      defaultSelected={values.defaultSelected}
      isDisabled={values.isDisabled}
      description={values.description || undefined}
      labelPlacement={values.labelPlacement}
      className={values.labelPlacement === 'start' ? 'max-w-96' : undefined}
    >
      {values.label}
    </Switch>
  ),
})
