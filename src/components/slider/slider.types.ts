import type { AriaSliderProps } from 'react-aria'
import type { ReactNode } from 'react'

export interface SliderProps extends AriaSliderProps<number> {
  label?: ReactNode
  showOutput?: boolean
  // How the output reads, e.g. { style: 'unit', unit: 'percent' }.
  formatOptions?: Intl.NumberFormatOptions
  className?: string
}
