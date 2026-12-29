import { tv } from 'tailwind-variants'
import { pressPopSmall } from '@/styles/motion'

export const steps = tv({
  slots: {
    base: 'flex w-full items-start gap-2',
    item: 'flex flex-1 items-start gap-2 last:flex-none',
    step: [
      'flex max-w-35 shrink-0 flex-col items-center gap-1.5 rounded-md text-center outline-none',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-4 data-[focus-visible=true]:ring-offset-background',
    ],
    circle: [
      'relative flex size-6 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors duration-250 ease-out-cubic',
      'data-[state=done]:border-primary data-[state=done]:bg-primary data-[state=done]:text-primary-foreground',
      'data-[state=current]:border-primary data-[state=current]:text-primary',
      'data-[state=next]:border-default data-[state=next]:text-foreground/60',
      ...pressPopSmall,
    ],
    text: 'flex flex-col gap-0.5',
    title: 'text-sm font-medium text-foreground transition-colors duration-150 data-[state=next]:text-foreground/60 data-[hover=true]:text-primary',
    description: 'text-xs text-foreground/60',
    // Level with the middle of the circles
    line: 'mt-2.75 h-0.5 min-w-4 flex-1 rounded-full bg-default transition-colors duration-250 ease-out-cubic data-[done=true]:bg-primary',
  },
})
