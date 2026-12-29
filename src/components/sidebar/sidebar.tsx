import { useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useLink } from 'react-aria'
import { IconSlot } from '@/components/icon'
import { useOwnTooltip } from '@/components/tooltip/tooltip'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { SidebarContext, useSidebarContext } from './sidebar-context'
import { sidebar } from './sidebar.styles'
import type { SidebarItemProps, SidebarProps, SidebarSectionProps } from './sidebar.types'

export function Sidebar(props: SidebarProps) {
  const { children, header, footer, isCollapsed = false, className } = props
  const styles = sidebar({ isCollapsed })
  return (
    <nav
      // The rail's width wins over an app's own width
      className={cn(styles.base(), className, isCollapsed && 'w-17.25')}
      aria-label={props['aria-label']}
    >
      {header ? <div className={styles.header()}>{header}</div> : null}
      <div className={styles.body()}>
        <SidebarContext.Provider value={{ isCollapsed }}>{children}</SidebarContext.Provider>
      </div>
      {footer ? <div className={styles.footer()}>{footer}</div> : null}
    </nav>
  )
}

export function SidebarSection({ children, title, className }: SidebarSectionProps) {
  const styles = sidebar(useSidebarContext())
  return (
    <div className={cn(styles.section(), className)}>
      {title ? <span className={styles.sectionTitle()}>{title}</span> : null}
      {children}
    </div>
  )
}

// Links go through useLink, so a react-aria RouterProvider higher up turns
// them into client side navigation for whatever router the app uses.
export function SidebarItem(props: SidebarItemProps) {
  const { children, icon, isActive = false, endContent, className, isIconOnly, ...linkOptions } = props
  const { isCollapsed, onItemPress } = useSidebarContext()
  const ref = useRef<HTMLAnchorElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { linkProps, isPressed } = useLink({ ...mergeProps(linkOptions, { onPressStart, onPress: onItemPress }), 'aria-label': props['aria-label'] }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled: linkOptions.isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()
  const { triggerProps, bubble } = useOwnTooltip(
    { content: isIconOnly ? props['aria-label'] : children, placement: 'right', isDisabled: !isCollapsed && !isIconOnly },
    ref,
  )
  const styles = sidebar({ isCollapsed })

  return (
    <>
      <a
        {...mergeProps(triggerProps, linkProps, hoverProps, focusProps)}
        ref={ref}
        href={linkOptions.href}
        className={cn(styles.item(), className)}
        aria-current={isActive ? 'page' : undefined}
        data-active={isActive}
        data-hover={isHovered}
        data-pressed={isPressed}
        data-pop={pop}
        data-focus-visible={isFocusVisible}
        data-disabled={linkOptions.isDisabled}
      >
        {icon ? (
          <span className={styles.itemIcon()} aria-hidden="true">
            <IconSlot icon={icon} size={18} />
          </span>
        ) : null}
        {children ? <span className={styles.itemLabel()}>{children}</span> : null}
        {endContent ? <span className={styles.itemEnd()}>{endContent}</span> : null}
      </a>
      {bubble}
    </>
  )
}
