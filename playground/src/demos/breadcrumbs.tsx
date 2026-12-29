import { Breadcrumbs } from '@/components/breadcrumbs'
import { defineDemo, numberProp } from '../lib/demo'

const items = [
  { key: 'home', title: 'Home' },
  { key: 'projects', title: 'Projects' },
  { key: 'web', title: 'Web' },
  { key: 'libraries', title: 'Libraries' },
  { key: 'piece-web', title: 'piece-web' },
]

export const breadcrumbsDemo = defineDemo({
  component: 'Breadcrumbs',
  description:
    'Where the current page sits in a hierarchy, with a way back up. The last crumb is the current page, and a long path can fold its middle into a menu.',
  hook: 'useBreadcrumbs',
  props: { maxItems: numberProp(5, 2, 5, { initial: 3 }) },
  code: (values) =>
    `<Breadcrumbs${values.maxItems < items.length ? `\n  maxItems={${values.maxItems}}` : ''}\n  items={[\n    { key: 'home', title: 'Home', href: '/' },\n    { key: 'projects', title: 'Projects', href: '/projects' },\n    ...\n  ]}\n/>`,
  Preview: ({ values }) => <Breadcrumbs items={items} maxItems={values.maxItems} />,
})
