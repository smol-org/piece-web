import type { ReactNode, RefObject } from 'react'
import type { AriaListBoxOptions } from 'react-aria'
import type { ListState } from 'react-stately'

export interface ListBoxProps<T> {
  state: ListState<T>
  listBoxProps: AriaListBoxOptions<T>
  listBoxRef: RefObject<HTMLUListElement | null>
  // Shown under the options, or alone when there are none.
  status?: ReactNode
}
