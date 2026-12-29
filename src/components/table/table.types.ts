import type { Key } from 'react-aria'
import type { ReactNode } from 'react'
import type { ColumnProps, TableStateProps } from 'react-stately'

interface TableSharedProps<T extends object> extends Pick<TableStateProps<T>, 'children' | 'sortDescriptor' | 'onSortChange'> {
  'aria-label'?: string
  isStriped?: boolean
  // Shows placeholder rows while there are none, and dims the ones there are.
  isLoading?: boolean
  // Shown when there are no rows. Defaults to "No results".
  emptyContent?: ReactNode
  // Keeps the header in view inside whatever scrolls around the table. The header takes the
  // table's background, so set that in className when it isn't the page's.
  isHeaderSticky?: boolean
  // Gives every row a button that opens this under it.
  renderDetail?: (key: Key) => ReactNode
  expandedKeys?: Iterable<Key>
  defaultExpandedKeys?: Iterable<Key>
  onExpandedChange?: (keys: Set<Key>) => void
  className?: string
}

interface GridOnlyProps<T extends object> extends Omit<TableStateProps<T>, 'children' | 'sortDescriptor' | 'onSortChange'> {
  // Makes rows pressable, e.g. to open a detail page. Passed through to useTable.
  onRowAction?: (key: Key) => void
}

// A grid is one tab stop and moves with the arrow keys, which is what selecting rows needs. isPlain
// is for rows that hold buttons, switches or links: a normal table, where Tab reaches each of them.
export type TableProps<T extends object> = TableSharedProps<T> &
  (({ isPlain?: false } & GridOnlyProps<T>) | ({ isPlain: true } & { [K in keyof GridOnlyProps<T>]?: never }))

export interface TableColumnProps<T>
  extends Omit<ColumnProps<T>, 'width' | 'minWidth' | 'maxWidth' | 'defaultWidth' | 'allowsResizing'> {
  // Pixels, or any CSS width. The columns without one share what's left.
  width?: number | string
  align?: 'start' | 'center' | 'end'
}
