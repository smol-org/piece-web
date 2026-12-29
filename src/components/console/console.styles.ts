import { tv } from 'tailwind-variants'
import { popoverMotion } from '@/styles/motion'

export const consoleStyles = tv({
  slots: {
    base: 'relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-content1 font-mono text-xs',
    log: 'scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-3 leading-5 text-foreground/85 outline-none data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-inset data-[focus-visible=true]:ring-focus',
    line: 'break-all whitespace-pre-wrap data-[highlighted=true]:-mx-4 data-[highlighted=true]:bg-warning/15 data-[highlighted=true]:px-4',
    empty: 'flex h-full items-center justify-center font-sans text-sm text-foreground/40',
    match: 'rounded-xs bg-warning/30 text-inherit data-[current=true]:bg-warning data-[current=true]:text-warning-foreground',
    findButton: 'absolute top-2 right-3 size-7 bg-content2 text-foreground/60',
    findBar: ['absolute top-2 right-3 z-10 flex max-w-[calc(100%-1.5rem)] items-center gap-0.5 rounded-lg border border-border bg-content2 p-1 font-sans shadow-md', ...popoverMotion],
    findInput: 'h-7 w-40 min-w-0 bg-transparent px-2 text-sm text-foreground outline-none placeholder:text-foreground/40',
    findCount: 'shrink-0 px-1.5 text-xs text-foreground/60 tabular-nums',
    findAction: 'size-7 text-foreground/60',
    jump: [
      'absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full border border-border bg-content2 px-3 py-1 font-sans text-xs font-medium text-foreground shadow-md',
      'outline-none transition-colors data-[hover=true]:bg-content3',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
    ],
    inputRow: 'flex items-center gap-2 border-t border-border bg-content2/50 px-4',
    prefix: 'shrink-0 select-none text-foreground/40',
    input: 'h-11 min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-foreground/35 disabled:cursor-not-allowed disabled:opacity-50',
  },
})

// ANSI colours mapped onto the semantic tokens, so console output follows the
// theme instead of carrying a separate terminal palette.
export const ansiColorClass = {
  black: 'text-foreground/50',
  red: 'text-danger',
  green: 'text-success',
  yellow: 'text-warning',
  blue: 'text-primary',
  magenta: 'text-secondary',
  cyan: 'text-primary',
  white: 'text-foreground',
} as const
