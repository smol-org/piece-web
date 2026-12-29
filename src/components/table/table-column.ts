import type { JSX } from 'react'
import { Column } from 'react-stately'
import type { TableColumnProps } from './table.types'

// react-stately only reads the props, Table draws the column.
export const TableColumn = Column as <T>(props: TableColumnProps<T>) => JSX.Element
