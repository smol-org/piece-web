import { useState } from 'react'
import { Button } from '@/components/button'
import { Chip } from '@/components/chip'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const chipDemo = defineDemo({
  component: 'Chip',
  description: 'A short label for a status, a category or a filter. Closable when it stands for something the user added.',
  accessibility: 'One with only an icon needs an aria-label. Give the close button its own through closeButtonProps, so it says what it removes.',
  props: {
    variant: enumProp(['solid', 'faded', 'outline', 'light'], 'solid'),
    color: enumProp(colors, 'default', { initial: 'primary' }),
    size: enumProp(threeSizes, 'md'),
    label: textProp('New', { isChildren: true }),
    hasDot: boolProp(),
    isPulsing: boolProp(),
    onClose: boolProp(false, { type: '() => void', code: (on) => (on ? 'onClose={() => remove(tag)}' : null) }),
  },
  exampleLabel: 'label',
  Preview: function ChipPreview({ values }) {
    const [isVisible, setIsVisible] = useState(true)
    if (!isVisible) {
      return (
        <Button size="sm" variant="light" onPress={() => setIsVisible(true)}>
          Bring it back
        </Button>
      )
    }
    return (
      <Chip variant={values.variant} color={values.color} size={values.size} hasDot={values.hasDot} isPulsing={values.isPulsing} onClose={values.onClose ? () => setIsVisible(false) : undefined}>
        {values.label}
      </Chip>
    )
  },
})
