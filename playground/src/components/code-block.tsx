import { cn } from '@/utils/cn'
import { highlight } from '../lib/highlight'
import { CopyButton } from './copy-button'

interface CodeBlockProps {
  code: string
  className?: string
}

export function CodeBlock({ code, className }: CodeBlockProps) {
  return (
    <div className={cn('relative rounded-lg bg-content2', className)}>
      <pre className="scrollbar overflow-x-auto p-4 pr-12 font-mono text-[13px] leading-relaxed text-foreground">
        <code>{highlight(code)}</code>
      </pre>
      <CopyButton text={code} className="absolute top-2 right-2" />
    </div>
  )
}
