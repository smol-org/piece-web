import { createContext, useContext } from 'react'
import type { RadioContextValue } from './radio.types'

export const RadioContext = createContext<RadioContextValue | null>(null)

export function useRadioContext() {
  const context = useContext(RadioContext)

  if (!context) {
    throw new Error('Radio must be rendered inside a RadioGroup')
  }

  return context
}
