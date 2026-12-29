import { tv } from 'tailwind-variants'

export const slider = tv({
  slots: {
    base: 'flex w-56 flex-col gap-2',
    labelRow: 'flex items-center justify-between text-sm',
    label: 'font-medium text-foreground',
    // ml-auto keeps the value on the right when there's no label.
    output: 'ml-auto text-foreground/60',
    track: 'relative flex items-center justify-center',
    filledTrack: 'absolute rounded-full bg-primary',
    baseTrack: 'absolute rounded-full bg-content2',
    rail: 'absolute',
    thumb: [
      // react-aria centers the thumb with an inline transform, Tailwind's
      // translate classes on top of that shifted it twice.
      'size-5 rounded-full border-2 border-primary bg-thumb shadow',
      'outline-none transition-[box-shadow] duration-150',
      'data-[hover=true]:ring-6 data-[hover=true]:ring-primary/20',
      'data-[dragging=true]:ring-8 data-[dragging=true]:ring-primary/25',
      'data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-offset-2 data-[focus-visible=true]:outline-focus',
    ],
  },
  variants: {
    orientation: {
      horizontal: {
        track: 'h-5 w-full',
        filledTrack: 'left-0 h-1.5',
        baseTrack: 'h-1.5 w-full',
        rail: 'inset-y-0 right-2.5 left-2.5',
        thumb: 'top-1/2',
      },
      vertical: {
        base: 'h-56 w-fit items-center',
        labelRow: 'flex-col gap-1',
        output: 'ml-0',
        track: 'w-5 flex-1',
        filledTrack: 'bottom-0 w-1.5',
        baseTrack: 'h-full w-1.5',
        rail: 'inset-x-0 top-2.5 bottom-2.5',
        thumb: 'left-1/2',
      },
    },
    isDisabled: {
      true: { base: 'opacity-50 pointer-events-none' },
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})
