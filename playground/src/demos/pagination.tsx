import { useState } from 'react'
import { Pagination } from '@/components/pagination'
import { boolProp, defineDemo, numberProp } from '../lib/demo'

export const paginationDemo = defineDemo({
  component: 'Pagination',
  description: 'Moves through pages of a long list. Siblings sets how many pages show around the current one.',
  accessibility: "A navigation landmark. The page you're on has aria-current.",
  props: {
    total: numberProp(20, 2, 50, { code: (total) => `total={${total}}` }),
    siblings: numberProp(1, 0, 3),
    isDisabled: boolProp(),
  },
  code: (values) =>
    `<Pagination\n  total={${values.total}}\n  page={page}\n  onChange={setPage}${values.siblings !== 1 ? `\n  siblings={${values.siblings}}` : ''}${values.isDisabled ? '\n  isDisabled' : ''}\n/>`,
  Preview: function PaginationPreview({ values }) {
    const [page, setPage] = useState(5)
    return <Pagination total={values.total} page={Math.min(page, values.total)} onChange={setPage} siblings={values.siblings} isDisabled={values.isDisabled} />
  },
})
