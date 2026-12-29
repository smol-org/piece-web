import { Segmented } from '@/components/segmented'
import type { SegmentedItem } from '@/components/segmented'
import { GridIcon, ListIcon, SplitViewIcon } from '@/icons'
import { boolProp, defineDemo, enumProp, threeSizes } from '../lib/demo'

const titled: SegmentedItem[] = [
  { key: 'grid', title: 'Grid', icon: GridIcon },
  { key: 'list', title: 'List', icon: ListIcon },
  { key: 'split', title: 'Split', icon: SplitViewIcon },
]

const iconOnly: SegmentedItem[] = [
  { key: 'grid', isIconOnly: true, icon: GridIcon, 'aria-label': 'Grid' },
  { key: 'list', isIconOnly: true, icon: ListIcon, 'aria-label': 'List' },
  { key: 'split', isIconOnly: true, icon: SplitViewIcon, 'aria-label': 'Split' },
]

export const segmentedDemo = defineDemo({
  component: 'Segmented',
  description: 'A compact choice between a few options that takes effect right away, like a filter or a layout. To switch between views with their own content, use Tabs.',
  hook: 'useRadioGroup',
  props: {
    size: enumProp(threeSizes, 'md'),
    fullWidth: boolProp(),
    isDisabled: boolProp(),
    isIconOnly: boolProp(false, { demoOnly: true, label: 'Only icons' }),
  },
  exampleLayout: 'stack',
  code: (values) =>
    `<Segmented\n  aria-label="Layout"${values.size !== 'md' ? `\n  size="${values.size}"` : ''}${values.fullWidth ? '\n  fullWidth' : ''}${values.isDisabled ? '\n  isDisabled' : ''}\n  items={[\n    ${values.isIconOnly ? "{ key: 'grid', isIconOnly: true, icon: GridIcon, 'aria-label': 'Grid' }" : "{ key: 'grid', title: 'Grid', icon: GridIcon }"},\n    ...\n  ]}\n  value={layout}\n  onChange={setLayout}\n/>`,
  Preview: ({ values }) => (
    <div className={values.fullWidth ? 'w-80' : undefined}>
      <Segmented
        aria-label="Layout"
        size={values.size}
        fullWidth={values.fullWidth}
        isDisabled={values.isDisabled}
        items={values.isIconOnly ? iconOnly : titled}
        defaultValue="grid"
      />
    </div>
  ),
})
