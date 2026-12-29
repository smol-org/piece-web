import type { ReactNode } from 'react'

export interface ColorPickerProps {
  // Hex strings, "#rrggbb". Anything parseColor accepts works as input.
  value?: string
  defaultValue?: string
  onChange?: (hex: string) => void
  // Fires once a drag or keyboard change settles, for saving.
  onChangeEnd?: (hex: string) => void
  // Quick picks shown under the field.
  swatches?: string[]
  label?: ReactNode
  showInput?: boolean
  isDisabled?: boolean
  className?: string
}
