import { useRef } from 'react'
import { mergeProps, useButton, useDisclosure, useFocusRing, useHover } from 'react-aria'
import { cn } from '@/utils/cn'
import { useAccordionContext } from './accordion-context'
import { accordion } from './accordion.styles'
import type { AccordionItemProps } from './accordion.types'
import { Icon } from '@/components/icon'
import { ChevronDownIcon } from '@/icons'

export function AccordionItem(props: AccordionItemProps) {
  const { id, title, subtitle, children, isDisabled, className } = props
  const ariaLabel = props.isIconOnly ? props['aria-label'] : undefined
  const { state, variant } = useAccordionContext()

  const isExpanded = state.expandedKeys.has(id)
  const itemDisabled = isDisabled || state.isDisabled

  const disclosureState = {
    isExpanded,
    setExpanded: (expanded: boolean) => {
      if (expanded !== isExpanded) state.toggleKey(id)
    },
    expand: () => {
      if (!isExpanded) state.toggleKey(id)
    },
    collapse: () => {
      if (isExpanded) state.toggleKey(id)
    },
    toggle: () => state.toggleKey(id),
  }

  const panelRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const { buttonProps: disclosureButtonProps, panelProps } = useDisclosure(
    { isDisabled: itemDisabled },
    disclosureState,
    panelRef,
  )
  const { buttonProps } = useButton(disclosureButtonProps, buttonRef)
  const { hoverProps, isHovered } = useHover({ isDisabled: itemDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const styles = accordion({ variant })

  return (
    <div className={cn(styles.item(), className)}>
      <button
        {...mergeProps(buttonProps, hoverProps, focusProps)}
        ref={buttonRef}
        className={styles.trigger()}
        aria-label={ariaLabel}
        data-hover={isHovered}
        data-focus-visible={isFocusVisible}
        data-disabled={itemDisabled}
      >
        <span className="flex flex-col items-start gap-0.5">
          <span>{title}</span>
          {subtitle ? <span className="text-xs font-normal text-foreground/50">{subtitle}</span> : null}
        </span>
        <Icon icon={ChevronDownIcon} className={styles.triggerIcon()} data-expanded={isExpanded} />
      </button>
      <div {...panelProps} ref={panelRef} className={styles.panel()}>
        <div className={styles.panelContent()}>{children}</div>
      </div>
    </div>
  )
}
