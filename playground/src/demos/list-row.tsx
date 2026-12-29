import { useState } from 'react'
import { MoreHorizontalIcon, ServerStackIcon } from '@/icons'
import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { Chip } from '@/components/chip'
import { Icon } from '@/components/icon'
import { ListRow } from '@/components/list-row'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

const servers = [
  { id: 'survival', name: 'Survival', detail: 'Fabric 1.21.4, 12 players' },
  { id: 'creative', name: 'Creative', detail: 'Paper 1.21.4, empty' },
  { id: 'lobby', name: 'Lobby', detail: 'Velocity, 31 players' },
]

export const listRowDemo = defineDemo({
  component: 'ListRow',
  description: 'One line in a list of things, like devices or schedules: a picture, a title and what can be done with it. For several columns that line up, use a Table.',
  hook: 'useButton',
  accessibility: 'A list item, so put it inside a ul or ol. A pressable row is one button named by its title, and buttons at its end are tab stops of their own.',
  props: {
    description: boolProp(false, { initial: true, type: 'ReactNode', code: (on) => (on ? 'description={server.detail}' : null) }),
    start: enumProp(['icon', 'startContent', 'none'], 'none', {
      initial: 'icon',
      demoOnly: true,
      label: 'In front',
    }),
    endContent: boolProp(false, { initial: true, type: 'ReactNode' }),
    onPress: boolProp(false, { initial: true, type: '() => void' }),
  },
  examples: [],
  code: (values) => {
    const attributes = [
      'title={server.name}',
      values.description && 'description={server.detail}',
      values.start === 'icon' && 'icon={ServerStackIcon}',
      values.start === 'startContent' && 'startContent={<Avatar size="sm" name={server.name} />}',
      values.endContent && 'endContent={<Chip size="sm">Online</Chip>}',
      values.onPress && 'isSelected={server.id === openId}\n      onPress={() => setOpenId(server.id)}',
    ].filter(Boolean)
    return `<ul aria-label="Servers">\n  {servers.map((server) => (\n    <ListRow\n      key={server.id}\n      ${attributes.join('\n      ')}\n    />\n  ))}\n</ul>`
  },
  Preview: function ListRowPreview({ values }) {
    const [openId, setOpenId] = useState('creative')
    return (
      <ul aria-label="Servers" className="w-112 max-w-full text-left">
        {servers.map((server) => (
          <ListRow
            key={server.id}
            title={server.name}
            description={values.description ? server.detail : undefined}
            icon={values.start === 'icon' ? ServerStackIcon : undefined}
            startContent={values.start === 'startContent' ? <Avatar size="sm" name={server.name} /> : undefined}
            endContent={
              values.endContent ? (
                <>
                  <Chip size="sm" variant="faded" color="success">
                    Online
                  </Chip>
                  <Button isIconOnly size="sm" variant="light" aria-label={`More for ${server.name}`}>
                    <Icon icon={MoreHorizontalIcon} />
                  </Button>
                </>
              ) : undefined
            }
            isSelected={values.onPress ? server.id === openId : undefined}
            onPress={values.onPress ? () => setOpenId(server.id) : undefined}
          />
        ))}
      </ul>
    )
  },
})
