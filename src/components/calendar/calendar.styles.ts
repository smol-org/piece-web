import { tv } from 'tailwind-variants'
import { pressPopSmall } from '@/styles/motion'

const ring =
  'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background'

// Shared by Calendar and RangeCalendar. A single date is a range that starts and ends on the same day.
export const calendar = tv({
  slots: {
    base: 'inline-flex w-fit flex-col gap-3 rounded-xl border border-border bg-content1 p-4',
    header: 'flex items-center justify-between gap-2',
    title: 'text-sm font-semibold text-foreground',
    navButton: [
      'relative flex size-8 items-center justify-center rounded-full text-foreground/60 outline-none transition-colors duration-150',
      'data-[hover=true]:bg-content2 data-[hover=true]:text-foreground',
      ...pressPopSmall,
      ring,
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-30',
    ],
    grid: 'border-collapse',
    headerCell: 'w-9 pb-2 text-xs font-medium text-foreground/50',
    cell: 'p-0 text-center',
    cellWrap: [
      'flex items-center justify-center py-0.5',
      'data-[in-range=true]:bg-primary/15',
      'data-[selection-start=true]:rounded-l-full',
      'data-[selection-end=true]:rounded-r-full',
    ],
    cellButton: [
      'z-10 flex size-9 cursor-pointer items-center justify-center rounded-full text-sm text-foreground outline-none transition-colors duration-150',
      'data-[hover=true]:bg-content2',
      'data-[today=true]:font-semibold data-[today=true]:not-data-[selection-start=true]:not-data-[selection-end=true]:text-primary',
      'data-[selection-start=true]:bg-primary data-[selection-start=true]:text-primary-foreground',
      'data-[selection-end=true]:bg-primary data-[selection-end=true]:text-primary-foreground',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-30',
      'data-[unavailable=true]:pointer-events-none data-[unavailable=true]:text-foreground/30 data-[unavailable=true]:line-through',
      ring,
    ],
  },
})

export type CalendarStyles = ReturnType<typeof calendar>
