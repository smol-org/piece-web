import { useDisclosureGroupState } from 'react-stately'
import { cn } from '@/utils/cn'
import { AccordionContext } from './accordion-context'
import { accordion } from './accordion.styles'
import type { AccordionProps } from './accordion.types'

export function Accordion(props: AccordionProps) {
  const {
    children,
    variant = 'light',
    allowsMultipleExpanded,
    isDisabled,
    expandedKeys,
    defaultExpandedKeys,
    onExpandedChange,
    className,
  } = props

  const state = useDisclosureGroupState({
    allowsMultipleExpanded,
    isDisabled,
    expandedKeys,
    defaultExpandedKeys,
    onExpandedChange,
  })

  const styles = accordion({ variant })

  return (
    <AccordionContext.Provider value={{ state, variant }}>
      <div className={cn(styles.base(), className)}>{children}</div>
    </AccordionContext.Provider>
  )
}
