import type { SVGProps } from 'react'
import type { Size } from '@/types/shared'

export type SpinnerVariant = 'ring' | 'arc' | 'spokes' | 'dots' | 'pieces'

export interface SpinnerProps extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'children' | 'aria-label'> {
  variant?: SpinnerVariant
  size?: Size
  // Spinners are hidden from screen readers unless labelled. Label one only when nothing
  // next to it already says what's loading.
  'aria-label'?: string
}
