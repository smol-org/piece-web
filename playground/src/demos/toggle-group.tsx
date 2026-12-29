import { ToggleGroup } from '@/components/toggle-group'
import type { ToggleGroupItem } from '@/components/toggle-group'
import { EyeIcon, GridIcon, LayersIcon } from '@/icons'
import { boolProp, defineDemo, enumProp, threeSizes } from '../lib/demo'

const titled: ToggleGroupItem[] = [
  { key: 'grid', title: 'Grid', icon: GridIcon },
  { key: 'layers', title: 'Layers', icon: LayersIcon },
  { key: 'preview', title: 'Preview', icon: EyeIcon },
]

const iconOnly: ToggleGroupItem[] = [
  { key: 'grid', isIconOnly: true, icon: GridIcon, 'aria-label': 'Grid' },
  { key: 'layers', isIconOnly: true, icon: LayersIcon, 'aria-label': 'Layers' },
  { key: 'preview', isIconOnly: true, icon: EyeIcon, 'aria-label': 'Preview' },
]

export const toggleGroupDemo = defineDemo({
  component: 'ToggleGroup',
  description: 'A row of buttons that stay pressed, like what a toolbar shows and hides. When exactly one has to be picked, use Segmented.',
  hook: 'useToggleButtonGroup',
  props: {
    selectionMode: enumProp(['multiple', 'single'], 'multiple'),
    size: enumProp(threeSizes, 'md'),
    isDisabled: boolProp(),
    isIconOnly: boolProp(false, { demoOnly: true, label: 'Only icons' }),
  },
  exampleLayout: 'stack',
  code: (values) =>
    `<ToggleGroup\n  aria-label="Show"${values.selectionMode !== 'multiple' ? `\n  selectionMode="${values.selectionMode}"` : ''}${values.size !== 'md' ? `\n  size="${values.size}"` : ''}${values.isDisabled ? '\n  isDisabled' : ''}\n  items={[\n    ${values.isIconOnly ? "{ key: 'grid', isIconOnly: true, icon: GridIcon, 'aria-label': 'Grid' }" : "{ key: 'grid', title: 'Grid', icon: GridIcon }"},\n    ...\n  ]}\n  selectedKeys={shown}\n  onSelectionChange={setShown}\n/>`,
  Preview: ({ values }) => (
    <ToggleGroup
      // The state doesn't drop extra keys by itself when the mode changes
      key={values.selectionMode}
      aria-label="Show"
      selectionMode={values.selectionMode}
      size={values.size}
      isDisabled={values.isDisabled}
      items={values.isIconOnly ? iconOnly : titled}
      defaultSelectedKeys={['grid']}
    />
  ),
})
