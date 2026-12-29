import { useTableState } from 'react-stately'
import type { Key } from 'react-stately'
import { useControlledState } from 'react-stately/useControlledState'
import { table } from './table.styles'
import type { TableProps } from './table.types'

// What the grid and the plain table have in common: the collection, sorting and open details.
export function useTableParts<T extends object>(props: TableProps<T>) {
  const { isStriped, isHeaderSticky, expandedKeys: expandedKeysProp, defaultExpandedKeys, onExpandedChange } = props

  const state = useTableState({ ...props, showSelectionCheckboxes: props.selectionMode === 'multiple' })

  const [expandedKeys, setExpandedKeys] = useControlledState<Set<Key>>(
    expandedKeysProp ? new Set(expandedKeysProp) : undefined,
    new Set(defaultExpandedKeys),
    onExpandedChange,
  )

  function toggleDetail(key: Key) {
    const next = new Set(expandedKeys)
    if (!next.delete(key)) next.add(key)
    setExpandedKeys(next)
  }

  return {
    state,
    styles: table({ isStriped, isHeaderSticky }),
    rows: [...state.collection.body.childNodes],
    expandedKeys,
    toggleDetail,
  }
}
