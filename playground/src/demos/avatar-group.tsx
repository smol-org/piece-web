import { Avatar } from '@/components/avatar'
import { AvatarGroup } from '@/components/avatar-group'
import { defineDemo, enumProp, fourSizes, numberProp } from '../lib/demo'

const names = ['Tickbase', 'Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Linus Torvalds', 'Margaret Hamilton']

export const avatarGroupDemo = defineDemo({
  component: 'AvatarGroup',
  description: 'A few people at a glance, like who is on a team. The rest collapse into a count.',
  accessibility: 'Each person is read by name, then the count.',
  props: {
    size: enumProp(fourSizes, 'md'),
    max: numberProp(5, 1, 6, { initial: 4 }),
  },
  code: (values) =>
    `<AvatarGroup${values.size !== 'md' ? ` size="${values.size}"` : ''}${values.max !== 5 ? ` max={${values.max}}` : ''}>\n  <Avatar name="Tickbase" />\n  ...\n</AvatarGroup>`,
  Preview: ({ values }) => (
    <AvatarGroup max={values.max} size={values.size}>
      {names.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </AvatarGroup>
  ),
})
