import { Select, SelectItem, SelectSection } from '@/components/select'
import { boolProp, defineDemo, enumProp, radii, textProp, threeSizes } from '../lib/demo'

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape']
const vegetables = ['Carrot', 'Leek', 'Pepper']

export const selectDemo = defineDemo({
  component: 'Select',
  description: 'Picking one or more options from a list of up to about 15. For longer lists, a combobox lets people type.',
  hook: 'useSelect',
  accessibility: 'Chips stay out of the tab order. A keyboard unpicks an option in the list.',
  props: {
    selectionMode: enumProp(['single', 'multiple'], 'single'),
    variant: enumProp(['flat', 'flat-strong', 'faded', 'outline', 'underline'], 'flat'),
    size: enumProp(threeSizes, 'md'),
    radius: enumProp(radii, 'lg'),
    label: textProp('', { initial: 'Favorite fruit' }),
    placeholder: textProp('Select an option', { initial: 'Select a fruit' }),
    emptyContent: textProp('No options', { type: 'ReactNode' }),
    loadError: textProp('', { type: 'ReactNode' }),
    isLoading: boolProp(),
    isClearable: boolProp(),
    fullWidth: boolProp(),
    sections: boolProp(false, { demoOnly: true, label: 'With sections' }),
    isEmpty: boolProp(false, { demoOnly: true, label: 'Without options' }),
    isDisabled: boolProp(),
  },
  exampleLayout: 'stack',
  code: (values) => {
    const attributes = [
      values.selectionMode !== 'single' && `selectionMode="${values.selectionMode}"`,
      values.variant !== 'flat' && `variant="${values.variant}"`,
      values.size !== 'md' && `size="${values.size}"`,
      values.radius !== 'lg' && `radius="${values.radius}"`,
      values.label && `label="${values.label}"`,
      values.placeholder !== 'Select an option' && `placeholder="${values.placeholder}"`,
      values.emptyContent !== 'No options' && `emptyContent="${values.emptyContent}"`,
      values.loadError && `loadError="${values.loadError}"`,
      values.isLoading && 'isLoading',
      values.isClearable && 'isClearable',
      values.fullWidth && 'fullWidth',
      values.isDisabled && 'isDisabled',
    ].filter(Boolean)
    const items = values.sections
      ? '  <SelectSection title="Fruit">\n    <SelectItem key="apple">Apple</SelectItem>\n  </SelectSection>\n  <SelectSection title="Vegetables">\n    <SelectItem key="carrot">Carrot</SelectItem>\n  </SelectSection>'
      : '  <SelectItem key="apple">Apple</SelectItem>\n  <SelectItem key="banana">Banana</SelectItem>\n  ...'
    return `<Select${attributes.length ? `\n  ${attributes.join('\n  ')}\n` : ''}>\n${items}\n</Select>`
  },
  Preview: ({ values }) => (
    <Select
      // A picked key isn't a list of keys, so switching modes starts over
      key={values.selectionMode}
      selectionMode={values.selectionMode}
      variant={values.variant}
      size={values.size}
      radius={values.radius}
      label={values.label}
      placeholder={values.placeholder}
      emptyContent={values.emptyContent}
      loadError={values.loadError}
      isLoading={values.isLoading}
      isClearable={values.isClearable}
      fullWidth={values.fullWidth}
      isDisabled={values.isDisabled}
      className={values.fullWidth ? 'w-full' : 'w-72'}
    >
      {values.sections
        ? [
            <SelectSection key="fruit" title="Fruit">
              {fruits.map((fruit) => (
                <SelectItem key={fruit}>{fruit}</SelectItem>
              ))}
            </SelectSection>,
            <SelectSection key="vegetables" title="Vegetables">
              {vegetables.map((vegetable) => (
                <SelectItem key={vegetable}>{vegetable}</SelectItem>
              ))}
            </SelectSection>,
          ]
        : (values.isEmpty ? [] : fruits).map((fruit) => <SelectItem key={fruit}>{fruit}</SelectItem>)}
    </Select>
  ),
})
