import { useEffect, useState } from 'react'
import { cn } from '@/utils/cn'

export interface PageSection {
  id: string
  label: string
}

interface OnThisPageProps {
  sections: PageSection[]
}

export function OnThisPage({ sections }: OnThisPageProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id)

  useEffect(() => {
    // The last section whose heading has scrolled past the sticky header is the one being read.
    // At the bottom of the page the last sections can't reach the header, so the last one wins.
    const update = () => {
      let current = sections[0]?.id
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top < 140) current = section.id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) current = sections.at(-1)?.id ?? current
      setActiveId(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [sections])

  return (
    <nav aria-label="On this page" className="sticky top-15 hidden h-fit py-10 pr-6 text-sm xl:block">
      <p className="mb-2.5 font-semibold">On this page</p>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              aria-current={section.id === activeId ? 'location' : undefined}
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
              className={cn(
                'block w-full border-l py-1 pl-3 text-left transition-colors duration-150',
                section.id === activeId ? 'border-primary text-primary' : 'border-border text-foreground/60 hover:text-foreground',
              )}
            >
              {section.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
