import { useRef, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { mergeProps, useButton, useDisclosure, useFocusRing, useHover } from 'react-aria'
import type { AriaButtonProps } from 'react-aria'
import { useDisclosureState } from 'react-stately'
import { useControlledState } from 'react-stately/useControlledState'
import { Icon, IconSlot } from '@/components/icon'
import type { IconLike } from '@/components/icon'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/popover'
import { Tooltip } from '@/components/tooltip'
import { ChevronRightIcon } from '@/icons'
import { cn } from '@/utils/cn'
import { mergeRefs } from '@/utils/merge-refs'
import { usePressPop } from '@/utils/use-press-pop'
import { SidebarContext, useSidebarContext } from './sidebar-context'
import { sidebar } from './sidebar.styles'
import type { SidebarGroupProps } from './sidebar.types'

export function SidebarGroup(props: SidebarGroupProps) {
  const { children, title, icon, isActive = false, defaultExpanded = false, onExpandedChange, className } = props
  const { isCollapsed } = useSidebarContext()
  const [isExpanded, setIsExpanded] = useControlledState(props.isExpanded, defaultExpanded, onExpandedChange)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const styles = sidebar()

  // Folded on a collapsed sidebar, and back as it was after
  const isUnfolded = isExpanded && !isCollapsed
  const panelRef = useRef<HTMLDivElement>(null)
  const state = useDisclosureState({ isExpanded: isUnfolded, onExpandedChange: setIsExpanded })
  const { buttonProps, panelProps } = useDisclosure({ isExpanded: isUnfolded }, state, panelRef)

  return (
    <div className={cn(styles.section(), className)}>
      {/* Always there, so collapsing doesn't remount the button and lose its focus. */}
      <Tooltip content={title} placement="right" isDisabled={!isCollapsed || isPopoverOpen}>
        <Popover isOpen={isCollapsed && isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger>
            <GroupButton
              title={title}
              icon={icon}
              isActive={isActive && !isUnfolded}
              isExpanded={isUnfolded}
              disclosureProps={isCollapsed ? undefined : buttonProps}
            />
          </PopoverTrigger>
          <PopoverContent placement="right top" className={styles.groupPopover()}>
            <span className={styles.groupPopoverTitle()}>{title}</span>
            <SidebarContext.Provider value={{ isCollapsed: false, onItemPress: () => setIsPopoverOpen(false) }}>
              {children}
            </SidebarContext.Provider>
          </PopoverContent>
        </Popover>
      </Tooltip>
      <div {...panelProps} ref={panelRef} className={styles.groupPanel()}>
        <SidebarContext.Provider value={{ isCollapsed: false }}>
          <div className={styles.groupItems()}>{children}</div>
        </SidebarContext.Provider>
      </div>
    </div>
  )
}

interface GroupButtonProps extends AriaButtonProps {
  title: ReactNode
  icon: IconLike
  isActive: boolean
  isExpanded: boolean
  // Takes over from the props PopoverTrigger passes while the sidebar is open.
  disclosureProps: AriaButtonProps | undefined
  ref?: Ref<HTMLButtonElement>
}

function GroupButton({ title, icon, isActive, isExpanded, disclosureProps, ref: forwardedRef, ...popoverProps }: GroupButtonProps) {
  const { isCollapsed } = useSidebarContext()
  const ref = useRef<HTMLButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps, isPressed } = useButton(mergeProps(disclosureProps ?? popoverProps, { onPressStart }), ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()
  const styles = sidebar({ isCollapsed })

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={mergeRefs(ref, forwardedRef)}
      className={cn(styles.item(), styles.itemButton())}
      data-active={isActive}
      data-hover={isHovered}
      data-pressed={isPressed}
      data-pop={pop}
      data-focus-visible={isFocusVisible}
    >
      {icon ? (
        <span className={styles.itemIcon()} aria-hidden="true">
          <IconSlot icon={icon} size={18} />
        </span>
      ) : null}
      <span className={styles.itemLabel()}>{title}</span>
      <span className={styles.itemEnd()}>
        <Icon icon={ChevronRightIcon} size={14} className={styles.groupChevron()} data-expanded={isExpanded} />
      </span>
    </button>
  )
}
