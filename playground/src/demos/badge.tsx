import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const badgeDemo = defineDemo({
  component: 'Badge',
  description: 'A count or a dot on top of something else, like unread messages on an avatar.',
  accessibility: "The count is read after what it sits on. A dot isn't read at all, so say what it means in the label of the thing under it.",
  props: {
    color: enumProp(colors, 'default', { initial: 'danger' }),
    size: enumProp(threeSizes, 'md'),
    placement: enumProp(['top-right', 'top-left', 'bottom-right', 'bottom-left'], 'top-right'),
    content: textProp('', { initial: '5', showWhen: (values) => values.isDot !== true }),
    isDot: boolProp(),
    isInvisible: boolProp(),
  },
  code: (values) => {
    const attributes = [
      !values.isDot && values.content && `content="${values.content}"`,
      values.color !== 'default' && `color="${values.color}"`,
      values.size !== 'md' && `size="${values.size}"`,
      values.placement !== 'top-right' && `placement="${values.placement}"`,
      values.isDot && 'isDot',
      values.isInvisible && 'isInvisible',
    ].filter(Boolean)
    return `<Badge ${attributes.join(' ')}>\n  <Avatar name="Tickbase" />\n</Badge>`
  },
  Preview: ({ values }) => (
    <Badge content={values.content} color={values.color} size={values.size} placement={values.placement} isDot={values.isDot} isInvisible={values.isInvisible}>
      <Avatar name="Tickbase" size="lg" />
    </Badge>
  ),
})
