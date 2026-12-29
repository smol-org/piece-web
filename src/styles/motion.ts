// Overlay and press motion, shared by every component that opens or gets pressed.

// Must match the data-[exiting=true]:duration-* classes below.
export const exitDuration = {
  surface: 160,
  popover: 150,
} as const

// Modal, toast: fade, scale from 0.96 and rise 0.5rem.
export const surfaceMotion = [
  'transition-[opacity,scale,translate] duration-280 ease-out-cubic',
  'starting:opacity-0 motion-safe:starting:scale-96 motion-safe:starting:translate-y-2',
  'data-[exiting=true]:opacity-0 motion-safe:data-[exiting=true]:scale-96 motion-safe:data-[exiting=true]:translate-y-2',
  'data-[exiting=true]:duration-160 data-[exiting=true]:ease-in-cubic',
]

// Drawer: slides from its edge. The edge's translate comes from the drawer's placement.
export const panelMotion = [
  'transition-[opacity,translate] duration-280 ease-out-cubic starting:opacity-0',
  'data-[exiting=true]:opacity-0 data-[exiting=true]:duration-160 data-[exiting=true]:ease-in-cubic',
]

export const backdropMotion = [
  'transition-opacity duration-280 ease-out-cubic starting:opacity-0',
  'data-[exiting=true]:opacity-0 data-[exiting=true]:duration-160 data-[exiting=true]:ease-in-cubic',
]

// Select, dropdown, popover, tooltip: fade over 250ms and scale from 0.92
// over 200ms, from the edge facing the trigger. Needs data-placement.
export const popoverMotion = [
  'transition-[opacity,scale] duration-[250ms,200ms] ease-out-quint',
  'starting:opacity-0 motion-safe:starting:scale-92',
  'data-[exiting=true]:opacity-0 motion-safe:data-[exiting=true]:scale-92',
  'data-[exiting=true]:duration-150 data-[exiting=true]:ease-in-quint',
  'data-[placement=bottom]:origin-top data-[placement=top]:origin-bottom',
  'data-[placement=left]:origin-right data-[placement=right]:origin-left',
]

// Pairs with usePressPop. The element needs `relative` for the flash.
export const pressPop = [
  'motion-safe:data-[pop=a]:animate-press-a motion-safe:data-[pop=b]:animate-press-b',
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current after:opacity-0 after:content-['']",
  'motion-safe:data-[pop=a]:after:animate-flash-a motion-safe:data-[pop=b]:after:animate-flash-b',
]

// Small targets pop further.
export const pressPopSmall = [...pressPop, '[--press-scale:1.08]']

// Pairs with useGlide: the highlight behind the selected tab or segment.
export const glideMotion =
  'motion-safe:data-[gliding=true]:transition-[left,top,width,height] motion-safe:data-[gliding=true]:duration-250 motion-safe:data-[gliding=true]:ease-out-quint'
