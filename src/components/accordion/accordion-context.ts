import { createContext, useContext } from 'react'
import type { AccordionContextValue } from './accordion.types'

export const AccordionContext = createContext<AccordionContextValue | null>(null)

export function useAccordionContext() {
  const context = useContext(AccordionContext)

  if (!context) {
    throw new Error('AccordionItem must be rendered inside an Accordion')
  }

  return context
}
