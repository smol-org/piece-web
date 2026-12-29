import { useEffect, useState } from 'react'
import { Combobox, ComboboxItem } from '@/components/combobox'
import type { ComboboxProps } from '@/components/combobox'
import { boolProp, defineDemo, enumProp, jsx, textProp, threeSizes } from '../lib/demo'

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape', 'Honeydew']
const props = {
  selectionMode: enumProp(['single', 'multiple'], 'single'),
  variant: enumProp(['flat', 'flat-strong', 'faded', 'outline'], 'flat'),
  size: enumProp(threeSizes, 'md'),
  label: textProp('', { initial: 'Fruit' }),
  placeholder: textProp('', { initial: 'Search fruit...' }),
  emptyContent: textProp('No results', { type: 'ReactNode' }),
  loadError: textProp('', { type: 'ReactNode' }),
  isLoading: boolProp(),
  isClearable: boolProp(),
  isReadOnly: boolProp(),
  isDisabled: boolProp(),
  isServerSearch: boolProp(false, { demoOnly: true, label: 'Searches a server' }),
}

type Mode = 'single' | 'multiple'

export const comboboxDemo = defineDemo({
  component: 'Combobox',
  description: 'A long list people filter by typing, roughly 15 options or more. Picks one or several.',
  hook: 'useComboBox',
  accessibility:
    'Chips stay out of the tab order. Backspace in an empty field removes the last one, and the list unpicks any of them.',
  props,
  exampleLayout: 'stack',
  code: (values) =>
    values.isServerSearch
      ? jsx('Combobox', props, values, ['items={results}', 'onInputChange={search}']).replace(
          /\/>$/,
          '>\n  {(fruit) => <ComboboxItem key={fruit.id}>{fruit.name}</ComboboxItem>}\n</Combobox>',
        )
      : jsx('Combobox', props, values).replace(
          /\s*\/>$/,
          '\n>\n  <ComboboxItem key="apple">Apple</ComboboxItem>\n  ...\n</Combobox>',
        ),
  Preview: ({ values: { isServerSearch, ...values } }) =>
    isServerSearch ? (
      <ServerSearch key={values.selectionMode} {...values} />
    ) : (
      <Combobox key={values.selectionMode} {...values} className="w-72">
        {fruits.map((fruit) => (
          <ComboboxItem key={fruit}>{fruit}</ComboboxItem>
        ))}
      </Combobox>
    ),
})

// Stands in for a server: answers after a moment, and only with what matches.
function ServerSearch(props: Omit<ComboboxProps<{ name: string }, Mode>, 'children'>) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{ query: string; items: { name: string }[] }>()

  useEffect(() => {
    const timer = setTimeout(() => {
      const items = fruits.filter((fruit) => fruit.toLowerCase().includes(query.toLowerCase())).map((name) => ({ name }))
      setResults({ query, items })
    }, 700)
    return () => clearTimeout(timer)
  }, [query])

  return (
    <Combobox
      {...props}
      items={results?.items ?? []}
      onInputChange={setQuery}
      isLoading={props.isLoading || results?.query !== query}
      className="w-72"
    >
      {(fruit) => <ComboboxItem key={fruit.name}>{fruit.name}</ComboboxItem>}
    </Combobox>
  )
}
