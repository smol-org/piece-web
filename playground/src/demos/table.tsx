import { useMemo, useState } from 'react'
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@/components/table'
import type { SortDescriptor } from '@/components/table'
import { Button } from '@/components/button'
import type { Key } from 'react-stately'
import { boolProp, defineDemo, enumProp, textProp } from '../lib/demo'

interface FileRow {
  id: string
  name: string
  type: string
  size: string
}

const rows: FileRow[] = [
  { id: '1', name: 'Budget.xlsx', type: 'Spreadsheet', size: '128 KB' },
  { id: '2', name: 'Roadmap.pdf', type: 'Document', size: '2.4 MB' },
  { id: '3', name: 'Logo.svg', type: 'Image', size: '18 KB' },
  { id: '4', name: 'Presentation.key', type: 'Slides', size: '4.1 MB' },
  { id: '5', name: 'Notes.txt', type: 'Text', size: '3 KB' },
]

export const tableDemo = defineDemo({
  component: 'Table',
  description: 'Rows of records with the same fields, like files or servers. Columns can sort, rows can be selected and open a detail.',
  hook: 'useTable',
  accessibility: 'A grid is one tab stop, the arrow keys move inside it. With isPlain it is a normal table and Tab goes to every button, for rows that hold some.',
  props: {
    isPlain: boolProp(),
    selectionMode: enumProp(['none', 'single', 'multiple'], 'none', { initial: 'multiple', showWhen: (values) => !values.isPlain }),
    isStriped: boolProp(),
    isHeaderSticky: boolProp(),
    isLoading: boolProp(),
    renderDetail: boolProp(false, { type: '(key: Key) => ReactNode' }),
    emptyContent: textProp('No results', { type: 'ReactNode' }),
    isEmpty: boolProp(false, { demoOnly: true, label: 'Without rows' }),
  },
  examples: [],
  code: (values) =>
    `<Table\n  aria-label="Files"${values.isPlain ? '\n  isPlain' : values.selectionMode !== 'none' ? `\n  selectionMode="${values.selectionMode}"` : ''}${values.isStriped ? '\n  isStriped' : ''}${values.isHeaderSticky ? '\n  isHeaderSticky' : ''}${values.isLoading ? '\n  isLoading' : ''}${values.emptyContent !== 'No results' ? `\n  emptyContent="${values.emptyContent}"` : ''}${values.renderDetail ? '\n  renderDetail={(id) => <FileDetail id={id} />}' : ''}\n  sortDescriptor={sortDescriptor}\n  onSortChange={setSortDescriptor}\n>\n  <TableHeader>\n    <TableColumn key="name" allowsSorting>Name</TableColumn>\n    <TableColumn key="type" allowsSorting>Type</TableColumn>\n    <TableColumn key="size" allowsSorting width={112} align="end">Size</TableColumn>\n  </TableHeader>\n  <TableBody items={rows}>\n    {(item) => (\n      <TableRow key={item.id}>\n        {(columnKey) => <TableCell>{item[columnKey]}</TableCell>}\n      </TableRow>\n    )}\n  </TableBody>\n</Table>`,
  Preview: function TablePreview({ values }) {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({ column: 'name', direction: 'ascending' })
    const sortedRows = useMemo(() => {
      const column = sortDescriptor.column as keyof FileRow
      return [...rows].sort((a, b) => {
        const order = a[column].localeCompare(b[column])
        return sortDescriptor.direction === 'descending' ? -order : order
      })
    }, [sortDescriptor])
    return (
      // The sticky header needs something that scrolls around it
      <div className={`scrollbar w-xl max-w-full overflow-auto ${values.isHeaderSticky ? 'h-36' : ''}`}>
        <Table
          aria-label="Files"
          {...(values.isPlain ? { isPlain: true } : { selectionMode: values.selectionMode })}
          isStriped={values.isStriped}
          isHeaderSticky={values.isHeaderSticky}
          isLoading={values.isLoading}
          emptyContent={values.emptyContent}
          renderDetail={values.renderDetail ? (key) => <FileDetail id={key} /> : undefined}
          sortDescriptor={sortDescriptor}
          onSortChange={setSortDescriptor}
        >
          <TableHeader>
            <TableColumn key="name" allowsSorting>
              Name
            </TableColumn>
            <TableColumn key="type" allowsSorting>
              Type
            </TableColumn>
            <TableColumn key="size" allowsSorting width={112} align="end">
              Size
            </TableColumn>
          </TableHeader>
          <TableBody items={values.isEmpty ? [] : sortedRows}>
            {(item) => <TableRow key={item.id}>{(columnKey) => <TableCell>{item[columnKey as keyof FileRow]}</TableCell>}</TableRow>}
          </TableBody>
        </Table>
      </div>
    )
  },
})

function FileDetail({ id }: { id: Key }) {
  const file = rows.find((row) => row.id === id)
  return (
    <div className="flex items-center justify-between gap-4 pl-7 text-foreground/70">
      {file?.name} was changed yesterday.
      <Button size="sm" variant="faded" color="default">
        Download
      </Button>
    </div>
  )
}
