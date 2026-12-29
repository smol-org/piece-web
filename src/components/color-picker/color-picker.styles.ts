import { tv } from 'tailwind-variants'

// The thumbs sit on arbitrary colors, not theme surfaces, so the dark edge stays black in both themes.
const thumb = [
  'size-5 rounded-full border-2 border-thumb shadow-md outline-none ring-1 ring-black/20 transition-[box-shadow] duration-150',
  'data-[dragging=true]:ring-6 data-[dragging=true]:ring-thumb/30',
  'data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-offset-2 data-[focus-visible=true]:outline-focus',
]

export const colorPicker = tv({
  slots: {
    base: 'flex w-60 flex-col gap-3',
    label: 'text-sm font-medium text-foreground',
    area: 'relative h-40 w-full shrink-0 touch-none rounded-lg',
    areaThumb: thumb,
    hueTrack: 'relative h-3 w-full touch-none rounded-full',
    // react-aria sets left and the centering transform, not top.
    hueThumb: [...thumb, 'top-1/2'],
    fieldRow: 'flex items-center gap-2',
    preview: 'size-8 shrink-0 rounded-md border border-border',
    input: [
      'h-8 w-full min-w-0 rounded-md bg-content2 px-2.5 font-mono text-sm uppercase text-foreground outline-none',
      'transition-colors data-[hover=true]:bg-content3',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus',
      'data-[invalid=true]:text-danger',
    ],
    swatches: 'flex flex-wrap gap-1.5',
    swatch: [
      'size-6 rounded-md border border-foreground/10 outline-none',
      'transition-[box-shadow] duration-150 data-[hover=true]:ring-2 data-[hover=true]:ring-foreground/30',
      'data-[selected=true]:ring-2 data-[selected=true]:ring-foreground data-[selected=true]:ring-offset-2 data-[selected=true]:ring-offset-background',
      'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
    ],
  },
  variants: {
    isDisabled: {
      true: { base: 'pointer-events-none opacity-50' },
    },
  },
})
