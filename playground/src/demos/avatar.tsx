import { Avatar } from '@/components/avatar'
import { boolProp, colors, defineDemo, enumProp, fourSizes, radii, textProp } from '../lib/demo'

const imageSrc = 'https://i.pravatar.cc/150?img=12'

export const avatarDemo = defineDemo({
  component: 'Avatar',
  description: "A person or a team. Shows initials from the name when there's no picture, or when it fails to load.",
  accessibility: 'Read by its alt text, or by the name when there is none.',
  props: {
    size: enumProp(fourSizes, 'md'),
    radius: enumProp(radii, 'full'),
    color: enumProp(colors, 'default'),
    name: textProp('', { initial: 'Tickbase' }),
    src: boolProp(false, { initial: true, type: 'string', code: (on) => (on ? `src="${imageSrc}"` : null) }),
    brokenImage: boolProp(false, { demoOnly: true, label: 'Broken image url', showWhen: (values) => values.src === true }),
    isBordered: boolProp(),
  },
  Preview: ({ values }) => (
    <Avatar
      src={values.src ? (values.brokenImage ? 'https://broken.example/not-found.jpg' : imageSrc) : undefined}
      name={values.name}
      size={values.size}
      radius={values.radius}
      color={values.color}
      isBordered={values.isBordered}
    />
  ),
})
