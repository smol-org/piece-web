import { useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, VisuallyHidden } from 'react-aria'
import type { TableState } from 'react-stately'
import { Icon } from '@/components/icon'
import { Skeleton } from '@/components/skeleton'
import { ArrowDownIcon, ChevronRightIcon } from '@/icons'
import { cn } from '@/utils/cn'
import type { table } from './table.styles'
import type { TableColumnProps } from './table.types'

export type TableStyles = ReturnType<typeof table>
// GridNode isn't part of react-stately's public export map, so its shape is
// derived structurally from TableState instead of importing it by name.
export type TableNode<T> = TableState<T>['collection']['headerRows'][number]

// Matches the detail's duration-300
export const detailDuration = 300

const loadingRows = 5
// The checkbox with a cell's padding around it
const checkboxWidth = 40

const alignments = { start: undefined, center: 'text-center', end: 'text-end' }

// react-stately passes a column's props along untyped.
const propsOf = <T,>(column: TableNode<T> | null | undefined): Partial<TableColumnProps<T>> => column?.props ?? {}

export const alignOf = <T,>(column: TableNode<T> | null | undefined) => alignments[propsOf(column).align ?? 'start']

export const hasWidths = <T,>(columns: TableNode<T>[]) => columns.some((column) => propsOf(column).width !== undefined)

// Widths go here rather than on the header cells, a fixed table only looks at its first row.
export function ColumnWidths<T>({ columns }: { columns: TableNode<T>[] }) {
  if (!hasWidths(columns)) return null
  return (
    <colgroup>
      {columns.map((column) => (
        <col key={column.key} style={{ width: column.props.isSelectionCell ? checkboxWidth : propsOf(column).width }} />
      ))}
    </colgroup>
  )
}

interface ColumnTitleProps<T> {
  column: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  hasExpandSpace: boolean
}

export function ColumnTitle<T>({ column, state, styles, hasExpandSpace }: ColumnTitleProps<T>) {
  const { allowsSorting, align } = propsOf(column)
  const isSorted = state.sortDescriptor?.column === column.key

  return (
    // Reversed at the end, so the arrow's space isn't between the title and the edge it lines up with
    <span className={cn('inline-flex items-center gap-1', align === 'end' && 'flex-row-reverse', hasExpandSpace && styles.expandSpace())}>
      {column.rendered}
      {allowsSorting ? (
        <Icon
          icon={ArrowDownIcon}
          className={styles.sortIcon()}
          data-visible={isSorted}
          data-direction={isSorted ? state.sortDescriptor?.direction : undefined}
        />
      ) : null}
    </span>
  )
}

interface PlaceholderProps<T> {
  columns: TableNode<T>[]
  isLoading: boolean | undefined
  emptyContent: ReactNode
  // Only a grid needs its rows and cells to say what they are.
  isGrid: boolean
  styles: TableStyles
}

// What the body holds while there are no rows.
export function Placeholder<T>({ columns, isLoading, emptyContent, isGrid, styles }: PlaceholderProps<T>) {
  const rowRole = isGrid ? 'row' : undefined
  const cellRole = isGrid ? 'gridcell' : undefined

  if (!isLoading) {
    return (
      <tr role={rowRole}>
        <td role={cellRole} colSpan={columns.length} className={styles.empty()}>
          {emptyContent}
        </td>
      </tr>
    )
  }
  return Array.from({ length: loadingRows }, (_, row) => (
    <tr key={row} role={rowRole} aria-hidden={row > 0 || undefined} className={styles.row()}>
      {columns.map((column, index) => (
        <td key={column.key} role={cellRole} className={cn(styles.cell(), alignOf(column))}>
          {row === 0 && index === 0 ? <VisuallyHidden>Loading</VisuallyHidden> : null}
          <Skeleton className={cn('my-0.5 inline-block h-4 align-middle', column.props.isSelectionCell ? 'w-4 rounded-sm' : 'w-2/3')} />
        </td>
      ))}
    </tr>
  ))
}

interface ExpandButtonProps {
  label: string
  detailId: string
  isExpanded: boolean
  onPress: () => void
  // Focuses the detail and says whether that worked, for a grid that would skip it.
  onTabIntoDetail?: () => boolean
  styles: TableStyles
}

export function ExpandButton({ label, detailId, isExpanded, onPress, onTabIntoDetail, styles }: ExpandButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton(
    { onPress, 'aria-label': label, 'aria-expanded': isExpanded, 'aria-controls': isExpanded ? detailId : undefined },
    ref,
  )
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Tab' || event.shiftKey || !isExpanded) return
    if (onTabIntoDetail?.()) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps, { onKeyDown: handleKeyDown })}
      ref={ref}
      className={styles.expandButton()}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      <Icon icon={ChevronRightIcon} className={styles.expandIcon()} data-expanded={isExpanded} />
    </button>
  )
}

interface CellContentProps {
  expandButton: ReactNode
  children: ReactNode
}

export function CellContent({ expandButton, children }: CellContentProps) {
  if (!expandButton) return children
  return (
    <div className="flex items-center">
      {expandButton}
      <div className="min-w-0">{children}</div>
    </div>
  )
}

interface DetailProps {
  isExiting: boolean
  styles: TableStyles
  children: ReactNode
}

export function Detail({ isExiting, styles, children }: DetailProps) {
  return (
    <div className={styles.detail()} data-exiting={isExiting} inert={isExiting}>
      <div className={styles.detailContent()}>{children}</div>
    </div>
  )
}
