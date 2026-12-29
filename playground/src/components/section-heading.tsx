import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  children: ReactNode
  description?: ReactNode
}

export function SectionHeading({ id, children, description }: SectionHeadingProps) {
  return (
    <>
      <h2 id={id} className="mt-14 scroll-mt-24 text-2xl font-semibold tracking-tight">
        {children}
      </h2>
      {description ? <p className="mt-1.5 mb-4 text-foreground/60">{description}</p> : null}
    </>
  )
}
