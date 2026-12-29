import { useState } from 'react'
import { CodeIcon, ContrastIcon, RefreshIcon } from '@/icons'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { cn } from '@/utils/cn'
import type { Demo } from '../lib/demo'
import { CodeBlock } from './code-block'
import { CopyButton } from './copy-button'
import { PropControls } from './prop-controls'

interface PlaygroundCardProps {
  demo: Demo
}

export function PlaygroundCard({ demo }: PlaygroundCardProps) {
  const [values, setValues] = useState(demo.initialValues)
  const [isSplit, setIsSplit] = useState(false)
  const [isCodeOpen, setIsCodeOpen] = useState(false)
  // Bumped on reset so previews with their own state (an open modal, a typed value) start over too.
  const [resetCount, setResetCount] = useState(0)
  const code = demo.code(values)

  const stage = (themeClass?: string) => (
    <div
      key={`${themeClass ?? 'page'}-${resetCount}`}
      className={cn('flex min-w-0 flex-1 items-center justify-center px-8 py-14', themeClass && 'bg-background text-foreground dot-grid', themeClass)}
    >
      {demo.render(values)}
    </div>
  )

  return (
    <section id="playground" className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-content1">
      <div className="relative flex min-h-72 dot-grid">
        <div className="absolute top-2.5 right-2.5 z-10 flex gap-0.5 rounded-lg border border-border bg-content1 p-0.5">
          <Button
            size="sm"
            isIconOnly
            variant={isSplit ? 'faded' : 'light'}
            color="default"
            aria-label="Light and dark side by side"
            aria-pressed={isSplit}
            onPress={() => setIsSplit((current) => !current)}
          >
            <Icon icon={ContrastIcon} size={16} />
          </Button>
          <Button
            size="sm"
            isIconOnly
            variant="light"
            color="default"
            aria-label="Reset props"
            onPress={() => {
              setValues(demo.initialValues)
              setResetCount((count) => count + 1)
            }}
          >
            <Icon icon={RefreshIcon} size={16} />
          </Button>
        </div>
        {isSplit ? (
          <>
            {stage('light')}
            {stage('dark')}
          </>
        ) : (
          stage()
        )}
      </div>
      <PropControls demo={demo} values={values} onChange={setValues} />
      <div className="flex h-11 items-center justify-end gap-0.5 border-t border-border px-2">
        <Button
          size="sm"
          isIconOnly
          variant={isCodeOpen ? 'faded' : 'light'}
          color="default"
          aria-label={isCodeOpen ? 'Hide code' : 'Show code'}
          aria-expanded={isCodeOpen}
          onPress={() => setIsCodeOpen((current) => !current)}
        >
          <Icon icon={CodeIcon} size={16} />
        </Button>
        <CopyButton text={code} />
      </div>
      <div
        className={cn('grid transition-[grid-template-rows] duration-300 ease-out-cubic', isCodeOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
        inert={!isCodeOpen}
      >
        <div className="overflow-hidden">
          <CodeBlock code={code} className="rounded-none border-t border-border" />
        </div>
      </div>
    </section>
  )
}
