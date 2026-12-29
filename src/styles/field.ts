// The box around a form control, shared so Input, Select, DatePicker and the rest can't drift apart.

export const fieldBox = [
  'transition-colors duration-150',
  'data-[hover=true]:border-default-foreground/40',
  'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
  'data-[disabled=true]:opacity-50 data-[disabled=true]:pointer-events-none',
  // Still readable and copyable, so it isn't faded like a disabled one
  'data-[readonly=true]:border-dashed data-[readonly=true]:bg-transparent',
  'data-[readonly=true]:not-data-[invalid=true]:border-border',
  'data-[invalid=true]:border-danger',
]

// The filled ones have no border to color, the ring is enough there.
const focusBorder = 'data-[focused=true]:border-primary'

export const fieldVariant = {
  flat: 'border-2 border-transparent bg-content2',
  'flat-strong': 'border-2 border-transparent bg-content3',
  faded: `border-2 border-border bg-content1 ${focusBorder}`,
  outline: `border-2 border-default bg-transparent ${focusBorder}`,
  underline: `rounded-none border-b-2 border-default bg-transparent px-0 ${focusBorder}`,
}

// For small buttons inside a field. A tint, since a solid shade disappears on one of the variants.
export const fieldButtonHover = 'data-[hover=true]:bg-foreground/10 data-[hover=true]:text-foreground'
