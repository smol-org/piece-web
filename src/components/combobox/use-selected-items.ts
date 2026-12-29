import { useRef } from 'react'
import type { ComboBoxState, Key } from 'react-stately'
import type { SelectionMode } from 'react-stately/useComboBoxState'
import type { SelectedItem } from '@/components/listbox'

// The picked options in the order they were picked. Options searched on a server leave the
// collection with the next search, so the ones seen before are kept to still have a name.
export function useSelectedItems<T, M extends SelectionMode>(state: ComboBoxState<T, M>): SelectedItem[] {
  const seen = useRef(new Map<Key, SelectedItem>())
  for (const { key, rendered, textValue } of state.selectedItems) {
    seen.current.set(key, { key, rendered, textValue })
  }
  return [...state.selectionManager.selectedKeys].map(
    (key) => seen.current.get(key) ?? { key, rendered: String(key), textValue: String(key) },
  )
}
