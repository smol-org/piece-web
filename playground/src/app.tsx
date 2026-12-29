import { useEffect, useMemo, useState } from 'react'
import { MoonIcon, SunIcon } from '@/icons'
import { CommandPalette } from '@/components/command-palette'
import type { Command } from '@/components/command-palette'
import { EmptyState } from '@/components/empty-state'
import { DocPage, pageSections } from './components/doc-page'
import { DocsNav } from './components/docs-nav'
import { OnThisPage } from './components/on-this-page'
import { SiteHeader } from './components/site-header'
import { allDemos, demoGroups } from './demos'
import { libraryName } from './lib/brand'
import { useTheme } from './lib/theme'
import { routeHref, useHashRoute } from './lib/use-hash-route'

function requireFirstDemo() {
  const first = allDemos[0]
  if (!first) throw new Error('The playground needs at least one demo')
  return first
}

const firstDemo = requireFirstDemo()

export function App() {
  const route = useHashRoute()
  const { isDark, toggleTheme } = useTheme()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [recent, setRecent] = useState<string[]>([])

  const slug = route ?? firstDemo.slug
  const index = allDemos.findIndex((entry) => entry.slug === slug)
  const entry = allDemos[index]
  const sections = useMemo(() => (entry ? pageSections(entry.demo) : []), [entry])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = entry ? `${entry.name} - ${libraryName}` : libraryName
    if (entry) setRecent((current) => [entry.slug, ...current.filter((item) => item !== entry.slug)].slice(0, 4))
  }, [entry])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const commands: Command[] = [
    ...allDemos.map((demoEntry) => ({
      key: demoEntry.slug,
      title: demoEntry.name,
      group: demoEntry.group,
      icon: demoEntry.icon,
      keywords: demoEntry.demo.component,
      onAction: () => {
        window.location.hash = routeHref(demoEntry.slug)
      },
    })),
    {
      key: 'toggle-theme',
      title: isDark ? 'Switch to light mode' : 'Switch to dark mode',
      group: 'Actions',
      icon: isDark ? SunIcon : MoonIcon,
      keywords: 'theme dark light',
      onAction: toggleTheme,
    },
  ]

  const groupHome = (group: string) => demoGroups.find((demoGroup) => demoGroup.label === group)?.entries[0]?.slug ?? firstDemo.slug

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader homeSlug={firstDemo.slug} isDark={isDark} onToggleTheme={toggleTheme} onSearch={() => setIsSearchOpen(true)} />
      <div className="grid grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
        <DocsNav groups={demoGroups} activeSlug={slug} />
        <main className="mx-auto w-full max-w-208 min-w-0 px-10 pt-9 pb-24">
          {entry ? (
            <DocPage key={entry.slug} entry={entry} groupHome={groupHome(entry.group)} previous={allDemos[index - 1]} next={allDemos[index + 1]} />
          ) : (
            <EmptyState title="No component called that" description="Pick one from the list, or search with Ctrl K." className="mt-24" />
          )}
        </main>
        <OnThisPage sections={sections} />
      </div>
      <CommandPalette
        isOpen={isSearchOpen}
        onOpenChange={setIsSearchOpen}
        commands={commands}
        recent={recent.filter((item) => item !== slug)}
        placeholder="Search components"
        aria-label="Search"
      />
    </div>
  )
}
