import { useImperativeHandle, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import {
  FocusScope,
  mergeProps,
  useFocusManager,
  useFocusRing,
  useHover,
  useId,
  useTable,
  useTableCell,
  useTableColumnHeader,
  useTableHeaderRow,
  useTableRow,
  useTableRowGroup,
  useTableSelectAllCheckbox,
  useTableSelectionCheckbox,
} from 'react-aria'
import type { FocusManager } from 'react-aria'
import type { Key, TableState } from 'react-stately'
import { Checkbox } from '@/components/checkbox'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { PlainTable } from './plain-table'
import { alignOf, CellContent, ColumnTitle, ColumnWidths, Detail, detailDuration, ExpandButton, hasWidths, Placeholder } from './table-parts'
import type { TableNode, TableStyles } from './table-parts'
import type { TableProps } from './table.types'
import { useTableParts } from './use-table-parts'

export function Table<T extends object>(props: TableProps<T>) {
  return props.isPlain ? <PlainTable {...props} /> : <GridTable {...props} />
}

function GridTable<T extends object>(props: TableProps<T>) {
  const { isLoading, emptyContent = 'No results', renderDetail, className } = props
  const { state, styles, rows, expandedKeys, toggleDetail } = useTableParts(props)

  const ref = useRef<HTMLTableElement>(null)
  const { gridProps } = useTable(props, state, ref)

  const { columns } = state.collection
  const firstColumnKey = columns.find((column) => !column.props.isSelectionCell)?.key

  return (
    <table
      {...gridProps}
      ref={ref}
      className={cn(styles.base(), hasWidths(columns) && styles.fixed(), className)}
      aria-busy={isLoading || undefined}
    >
      <ColumnWidths columns={columns} />
      <RowGroup type="thead" className={styles.head()}>
        {state.collection.headerRows.map((headerRow) => (
          <HeaderRow key={headerRow.key} item={headerRow} state={state} className={styles.headerRow()}>
            {[...(state.collection.getChildren?.(headerRow.key) ?? [])].map((column) =>
              column.props.isSelectionCell ? (
                <SelectAllCell key={column.key} column={column} state={state} styles={styles} />
              ) : (
                <ColumnHeaderCell
                  key={column.key}
                  column={column}
                  state={state}
                  styles={styles}
                  hasExpandSpace={Boolean(renderDetail) && column.key === firstColumnKey}
                />
              ),
            )}
          </HeaderRow>
        ))}
      </RowGroup>
      <RowGroup type="tbody" className={styles.body()} isLoading={isLoading && rows.length > 0}>
        {rows.map((row, index) => (
          <BodyRow
            key={row.key}
            item={row}
            state={state}
            styles={styles}
            isOdd={index % 2 === 0}
            isExpanded={expandedKeys.has(row.key)}
            onToggleDetail={() => toggleDetail(row.key)}
            renderDetail={renderDetail}
          />
        ))}
        {rows.length > 0 ? null : (
          <Placeholder columns={columns} isLoading={isLoading} emptyContent={emptyContent} isGrid styles={styles} />
        )}
      </RowGroup>
    </table>
  )
}

interface RowGroupProps {
  type: 'thead' | 'tbody'
  className: string
  isLoading?: boolean
  children: ReactNode
}

function RowGroup({ type: Element, className, isLoading, children }: RowGroupProps) {
  const { rowGroupProps } = useTableRowGroup()

  return (
    <Element {...rowGroupProps} className={className} data-loading={isLoading}>
      {children}
    </Element>
  )
}

interface HeaderRowProps<T> {
  item: TableNode<T>
  state: TableState<T>
  className: string
  children: ReactNode
}

function HeaderRow<T>({ item, state, className, children }: HeaderRowProps<T>) {
  const ref = useRef<HTMLTableRowElement>(null)
  const { rowProps } = useTableHeaderRow({ node: item }, state, ref)

  return (
    <tr {...rowProps} ref={ref} className={className}>
      {children}
    </tr>
  )
}

interface ColumnHeaderCellProps<T> {
  column: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  hasExpandSpace: boolean
}

function ColumnHeaderCell<T>({ column, state, styles, hasExpandSpace }: ColumnHeaderCellProps<T>) {
  const ref = useRef<HTMLTableCellElement>(null)
  const { columnHeaderProps } = useTableColumnHeader({ node: column }, state, ref)
  const { focusProps, isFocusVisible } = useFocusRing()
  const { hoverProps, isHovered } = useHover({ isDisabled: !column.props.allowsSorting })

  return (
    <th
      {...mergeProps(columnHeaderProps, focusProps, hoverProps)}
      ref={ref}
      colSpan={column.colSpan ?? undefined}
      className={cn(styles.columnHeader(), alignOf(column))}
      data-sortable={column.props.allowsSorting || undefined}
      data-hover={column.props.allowsSorting && isHovered}
      data-focus-visible={isFocusVisible}
    >
      <ColumnTitle column={column} state={state} styles={styles} hasExpandSpace={hasExpandSpace} />
    </th>
  )
}

interface SelectAllCellProps<T> {
  column: TableNode<T>
  state: TableState<T>
  styles: TableStyles
}

function SelectAllCell<T>({ column, state, styles }: SelectAllCellProps<T>) {
  const ref = useRef<HTMLTableCellElement>(null)
  const { columnHeaderProps } = useTableColumnHeader({ node: column }, state, ref)
  const { checkboxProps } = useTableSelectAllCheckbox(state)
  const isSingleSelectionMode = state.selectionManager.selectionMode === 'single'

  return (
    <th {...columnHeaderProps} ref={ref} className={styles.checkboxColumnHeader()}>
      {!isSingleSelectionMode ? (
        // The cell's own usePress-based click handler calls preventDefault on every
        // click when it's disabled for pressing (true here since this header isn't
        // sortable), which cancels the browser's native label-to-input click
        // forwarding before the checkbox ever toggles. Stopping propagation on all
        // three phases keeps the event from reaching the cell at all.
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <Checkbox {...checkboxProps} size="sm" />
        </div>
      ) : null}
    </th>
  )
}

interface BodyRowProps<T> {
  item: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  isOdd: boolean
  isExpanded: boolean
  onToggleDetail: () => void
  renderDetail: ((key: Key) => ReactNode) | undefined
}

function BodyRow<T>({ item, state, styles, isOdd, isExpanded, onToggleDetail, renderDetail }: BodyRowProps<T>) {
  const ref = useRef<HTMLTableRowElement>(null)
  const detailFocusRef = useRef<FocusManager | null | undefined>(null)
  const detailId = useId()
  const { rowProps, isSelected, isDisabled } = useTableRow({ node: item }, state, ref)
  const { focusProps, isFocusVisible } = useFocusRing()
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { isMounted, isExiting } = usePresence(Boolean(renderDetail) && isExpanded, detailDuration)

  const cells = [...(state.collection.getChildren?.(item.key) ?? [])]
  const firstCell = cells.find((cell) => !cell.column?.props.isSelectionCell)

  return (
    <>
      <tr
        {...mergeProps(rowProps, focusProps, hoverProps)}
        ref={ref}
        className={styles.row()}
        data-odd={isOdd}
        data-selected={isSelected}
        data-hover={isHovered}
        data-disabled={isDisabled}
        data-expanded={isMounted}
        data-focus-visible={isFocusVisible}
      >
        {cells.map((cell) =>
          cell.column?.props.isSelectionCell ? (
            <CheckboxCell key={cell.key} cell={cell} state={state} styles={styles} />
          ) : (
            <BodyCell
              key={cell.key}
              cell={cell}
              state={state}
              styles={styles}
              expandButton={
                renderDetail && cell === firstCell ? (
                  <ExpandButton
                    label={`Details ${cell.textValue}`.trim()}
                    detailId={detailId}
                    isExpanded={isExpanded}
                    onPress={onToggleDetail}
                    // Tab leaves the grid from anywhere in it, which would skip the open detail
                    onTabIntoDetail={() => Boolean(detailFocusRef.current?.focusFirst({ tabbable: true }))}
                    styles={styles}
                  />
                ) : null
              }
            />
          ),
        )}
      </tr>
      {renderDetail && isMounted ? (
        // The grid would take arrow keys and Tab from what's inside, and move focus to a row
        <tr
          role="row"
          className={styles.detailRow()}
          onKeyDown={(event) => event.stopPropagation()}
          onFocus={(event) => event.stopPropagation()}
        >
          <td role="gridcell" id={detailId} colSpan={state.collection.columnCount} className="p-0">
            <Detail isExiting={isExiting} styles={styles}>
              <FocusScope>
                <DetailFocus managerRef={detailFocusRef} />
                <div className="px-3 pt-1 pb-3">{renderDetail(item.key)}</div>
              </FocusScope>
            </Detail>
          </td>
        </tr>
      ) : null}
    </>
  )
}

// Hands the detail's focus manager to the button outside its scope.
function DetailFocus({ managerRef }: { managerRef: RefObject<FocusManager | null | undefined> }) {
  const manager = useFocusManager()
  useImperativeHandle(managerRef, () => manager)
  return null
}

interface BodyCellProps<T> {
  cell: TableNode<T>
  state: TableState<T>
  styles: TableStyles
  expandButton?: ReactNode
}

function BodyCell<T>({ cell, state, styles, expandButton }: BodyCellProps<T>) {
  const ref = useRef<HTMLTableCellElement>(null)
  const { gridCellProps } = useTableCell({ node: cell }, state, ref)
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <td {...mergeProps(gridCellProps, focusProps)} ref={ref} className={cn(styles.cell(), alignOf(cell.column))} data-focus-visible={isFocusVisible}>
      <CellContent expandButton={expandButton}>{cell.rendered}</CellContent>
    </td>
  )
}

function CheckboxCell<T>({ cell, state, styles }: BodyCellProps<T>) {
  const ref = useRef<HTMLTableCellElement>(null)
  const { gridCellProps } = useTableCell({ node: cell }, state, ref)
  // A cell's parent is always its row, the type only allows null for top-level nodes.
  const { checkboxProps } = useTableSelectionCheckbox({ key: cell.parentKey! }, state)

  return (
    <td {...gridCellProps} ref={ref} className={styles.checkboxCell()}>
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <Checkbox {...checkboxProps} size="sm" />
      </div>
    </td>
  )
}
