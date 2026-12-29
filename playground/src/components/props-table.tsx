import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@/components/table'
import { apiRows } from '../lib/demo'
import type { Demo } from '../lib/demo'

interface PropsTableProps {
  demo: Demo
}

export function PropsTable({ demo }: PropsTableProps) {
  const rows = [...apiRows(demo.props), { name: 'className', type: 'string', defaultValue: '-' }].map((row) => ({ ...row, id: row.name }))

  return (
    <Table aria-label={`${demo.component} props`}>
      <TableHeader>
        <TableColumn key="name">Prop</TableColumn>
        <TableColumn key="type">Type</TableColumn>
        <TableColumn key="defaultValue">Default</TableColumn>
      </TableHeader>
      <TableBody items={rows}>
        {(row) => (
          <TableRow key={row.id}>
            <TableCell>
              <code className="font-mono text-[13px] text-primary">{row.name}</code>
            </TableCell>
            <TableCell>
              <code className="font-mono text-xs break-words text-foreground/60">{row.type}</code>
            </TableCell>
            <TableCell>
              <code className="font-mono text-[13px]">{row.defaultValue}</code>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
