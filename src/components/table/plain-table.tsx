import { useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import type { Key, TableState } from 'react-stately'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { alignOf, CellContent, ColumnTitle, ColumnWidths, Detail, detailDuration, ExpandButton, hasWidths, Placeholder } from './table-parts'
import type { TableNode, TableStyles } from './table-parts'
import type { TableProps } from './table.types'
import { useTableParts } from './use-table-parts'

// The same table without the grid. Tab goes through everything in the rows, which a grid leaves to the arrow keys.
export function PlainTable<T extends object>(props: TableProps<T>) {
  const { isLoading, emptyContent = 'No results', renderDetail, className } = props
  const { state, styles, rows, expandedKeys, toggleDetail } = useTableParts(props)
  const { collection } = state
  const { columns } = collection
  const firstColumnKey = columns[0]?.key

  return (
    <table
      aria-label={props['aria-label']}
      className={cn(styles.base(), hasWidths(columns) && styles.fixed(), className)}
      aria-busy={isLoading || undefined}
    >
      <ColumnWidths columns={columns} />
      <thead className={styles.head()}>
        {collection.headerRows.map((headerRow) => (
          <tr key={headerRow.key} className={styles.headerRow()}>
            {[...(collection.getChildren?.(headerRow.key) ?? [])].map((column) => (
              <HeaderCell
                key={column.key}
                column={column}
                state={state}
                styles={styles}
                hasExpandSpace={Boolean(renderDetail) && column.key === firstColumnKey}
              />
            ))}
          </tr>
        ))}
      </thead>
      <tbody className={styles.body()} data-loading={isLoading && rows.length > 0}>
        {rows.map((row, index) => (
          <Row
            key={row.key}
            row={row}
            state={state}
            styles={styles}
            isOdd={index % 2 === 0}
            isExpanded={expandedKeys.has(row.key)}
            onToggleDetail={() => toggleDetail(row.key)}
            renderDetail={renderDetail}
          />
        ))}
        {rows.length > 0 ? null : (
          <Placeholder columns={columns} isLoading={isLoading} emptyContent={emptyContent} isGrid={false} styles={styles} />
        )}
      </tbody>
    </table>
  )
}

interface HeaderCellProps<T> {
  column: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  hasExpandSpace: boolean
}

function HeaderCell<T>({ column, state, styles, hasExpandSpace }: HeaderCellProps<T>) {
  const isSortable = Boolean(column.props.allowsSorting)
  const isSorted = state.sortDescriptor?.column === column.key
  const title = <ColumnTitle column={column} state={state} styles={styles} hasExpandSpace={hasExpandSpace} />

  return (
    <th
      scope="col"
      colSpan={column.colSpan ?? undefined}
      className={cn(styles.columnHeader(), alignOf(column), isSortable && 'p-0')}
      aria-sort={isSortable ? (isSorted ? state.sortDescriptor?.direction : 'none') : undefined}
    >
      {isSortable ? (
        <SortButton onPress={() => state.sort(column.key)} className={cn(styles.sortButton(), alignOf(column))}>
          {title}
        </SortButton>
      ) : (
        title
      )}
    </th>
  )
}

function SortButton({ onPress, className, children }: { onPress: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      {children}
    </button>
  )
}

interface RowProps<T> {
  row: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  isOdd: boolean
  isExpanded: boolean
  onToggleDetail: () => void
  renderDetail: ((key: Key) => ReactNode) | undefined
}

function Row<T>({ row, state, styles, isOdd, isExpanded, onToggleDetail, renderDetail }: RowProps<T>) {
  const detailId = useId()
  const { isMounted, isExiting } = usePresence(Boolean(renderDetail) && isExpanded, detailDuration)
  const { collection } = state
  const cells = [...(collection.getChildren?.(row.key) ?? [])]

  return (
    <>
      <tr className={styles.row()} data-odd={isOdd} data-expanded={isMounted}>
        {cells.map((cell, index) => {
          const { column } = cell
          const content = (
            <CellContent
              expandButton={
                renderDetail && index === 0 ? (
                  <ExpandButton
                    label={`Details ${cell.textValue}`.trim()}
                    detailId={detailId}
                    isExpanded={isExpanded}
                    onPress={onToggleDetail}
                    styles={styles}
                  />
                ) : null
              }
            >
              {cell.rendered}
            </CellContent>
          )
          return column && collection.rowHeaderColumnKeys.has(column.key) ? (
            <th key={cell.key} scope="row" className={cn(styles.cell(), 'text-left font-normal', alignOf(column))}>
              {content}
            </th>
          ) : (
            <td key={cell.key} className={cn(styles.cell(), alignOf(column))}>
              {content}
            </td>
          )
        })}
      </tr>
      {renderDetail && isMounted ? (
        <tr className={styles.detailRow()}>
          <td id={detailId} colSpan={collection.columnCount} className="p-0">
            <Detail isExiting={isExiting} styles={styles}>
              <div className="px-3 pt-1 pb-3">{renderDetail(row.key)}</div>
            </Detail>
          </td>
        </tr>
      ) : null}
    </>
  )
}
