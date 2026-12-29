import { Avatar } from '@/components/avatar'
import { Skeleton } from '@/components/skeleton'
import { boolProp, defineDemo } from '../lib/demo'

export const skeletonDemo = defineDemo({
  component: 'Skeleton',
  description: "A placeholder in the shape of content that's still loading. Goes away with isLoaded.",
  accessibility: "Hidden from screen readers until isLoaded, along with what's inside it.",
  props: {
    isLoaded: boolProp(),
  },
  code: (values) => `<Skeleton isLoaded={${values.isLoaded}}>\n  <Avatar name="Tickbase" />\n</Skeleton>`,
  Preview: ({ values }) => (
    <div className="flex items-center gap-3">
      <Skeleton isLoaded={values.isLoaded} className="rounded-full">
        <Avatar name="Tickbase" size="lg" />
      </Skeleton>
      <div className="flex flex-col gap-2">
        <Skeleton isLoaded={values.isLoaded} className="h-3 w-32">
          <div className="h-3 w-32 rounded bg-transparent" />
        </Skeleton>
        <Skeleton isLoaded={values.isLoaded} className="h-3 w-20">
          <div className="h-3 w-20 rounded bg-transparent" />
        </Skeleton>
      </div>
    </div>
  ),
})
