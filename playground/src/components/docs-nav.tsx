import { Sidebar, SidebarItem, SidebarSection } from '@/components/sidebar'
import type { DemoGroup } from '../demos'
import { routeHref } from '../lib/use-hash-route'

interface DocsNavProps {
  groups: DemoGroup[]
  activeSlug: string
}

export function DocsNav({ groups, activeSlug }: DocsNavProps) {
  return (
    <Sidebar aria-label="Components" className="sticky top-15 h-[calc(100dvh-3.75rem)] w-auto bg-transparent py-5">
      {groups.map((group) => (
        <SidebarSection key={group.label} title={group.label}>
          {group.entries.map((entry) => (
            <SidebarItem key={entry.slug} href={routeHref(entry.slug)} isActive={entry.slug === activeSlug} className="h-8">
              {entry.name}
            </SidebarItem>
          ))}
        </SidebarSection>
      ))}
    </Sidebar>
  )
}
