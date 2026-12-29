import { useEffect, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { flushSync } from 'react-dom'
import {
  DismissButton,
  FocusScope,
  mergeProps,
  Overlay,
  useMenu,
  useMenuItem,
  useMenuSection,
  usePopover,
  useSubmenuTrigger,
} from 'react-aria'
import type { AriaMenuItemProps, AriaMenuOptions, AriaPopoverProps } from 'react-aria'
import { useSubmenuTriggerState, useTreeState } from 'react-stately'
import type { Node, RootMenuTriggerState, SubmenuTriggerState, TreeState } from 'react-stately'
import { Icon, IconSlot } from '@/components/icon'
import { Kbd } from '@/components/kbd'
import { listbox, listboxMaxHeight } from '@/components/listbox'
import type { ListBoxStyles } from '@/components/listbox'
import { CheckIcon, ChevronRightIcon } from '@/icons'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { useMenuContext } from './menu-context'
import { menu } from './menu.styles'
import type { MenuStyles } from './menu.styles'
import type { MenuItemProps, MenuProps } from './menu.types'

// What every level of one open menu shares.
interface MenuRoot {
  state: RootMenuTriggerState
  // Holds the menu and its submenus, so a press in any of them isn't outside the others.
  groupRef: RefObject<HTMLDivElement | null>
  menuProps: Pick<AriaMenuOptions<unknown>, 'onAction' | 'onClose' | 'disabledKeys'>
  maxHeight?: number
  className?: string
  styles: Omit<ListBoxStyles, 'popover'> & MenuStyles
}

export function Menu<T extends object>(props: MenuProps<T>) {
  const { state, anchor } = useMenuContext()
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  return isMounted ? <RootPopover key={anchor?.key} {...props} isExiting={isExiting} /> : null
}

function RootPopover<T extends object>(props: MenuProps<T> & { isExiting: boolean }) {
  const { state, triggerRef, menuProps: triggerMenuProps, anchor } = useMenuContext()
  const { placement = 'bottom start', offset = anchor ? 0 : 6, isExiting, className, ...restProps } = props

  const treeState = useTreeState(restProps)

  const groupRef = useRef<HTMLDivElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  const styles = { ...listbox(), ...menu() }
  const onClose = restProps.onClose ?? state.close
  const root: MenuRoot = {
    state,
    groupRef,
    menuProps: { onAction: restProps.onAction as MenuRoot['menuProps']['onAction'], onClose, disabledKeys: restProps.disabledKeys },
    // A menu at the pointer has the whole window to open into
    maxHeight: anchor ? undefined : listboxMaxHeight,
    className,
    styles,
  }

  const { popoverProps, placement: actualPlacement } = usePopover(
    { triggerRef, popoverRef, groupRef, placement, offset, maxHeight: root.maxHeight, getTargetRect: () => anchor?.rect },
    state,
  )
  useRightClickOutside(groupRef, state)

  return (
    <Overlay>
      <FocusScope restoreFocus autoFocus>
        <div ref={groupRef} className="contents">
          <div
            {...popoverProps}
            ref={popoverRef}
            tabIndex={-1}
            className={cn(listbox().popover(), styles.popover(), anchor && styles.atPointer(), className)}
            data-placement={actualPlacement}
            data-exiting={isExiting}
          >
            <DismissButton onDismiss={state.close} />
            <MenuList
              ariaProps={mergeProps(triggerMenuProps, restProps, { onClose })}
              menuRef={menuRef}
              state={treeState}
              root={root}
            />
            <DismissButton onDismiss={state.close} />
          </div>
        </div>
      </FocusScope>
    </Overlay>
  )
}

// react-aria only closes on a left press. A right click also has to close the menu, and then
// reach what is under it, which was inert until now.
function useRightClickOutside(groupRef: RefObject<HTMLElement | null>, state: RootMenuTriggerState) {
  const { isOpen, close } = state
  const closeRef = useRef(close)
  useEffect(() => {
    closeRef.current = close
  })

  useEffect(() => {
    if (!isOpen) return
    const onContextMenu = (event: MouseEvent) => {
      event.preventDefault()
      if (event.target instanceof Element && groupRef.current?.contains(event.target)) return
      flushSync(() => closeRef.current())
      const { clientX, clientY } = event
      document
        .elementFromPoint(clientX, clientY)
        ?.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2, clientX, clientY }))
    }
    // Capturing, so it can't catch the same click that opened the menu
    window.addEventListener('contextmenu', onContextMenu, true)
    return () => window.removeEventListener('contextmenu', onContextMenu, true)
  }, [isOpen, groupRef])
}

interface LevelProps<T> {
  state: TreeState<T>
  menuRef: RefObject<HTMLUListElement | null>
  root: MenuRoot
}

function MenuList<T extends object>({ ariaProps, state, menuRef, root }: LevelProps<T> & { ariaProps: AriaMenuOptions<T> }) {
  const { menuProps } = useMenu(ariaProps, state, menuRef)
  const level = { state, menuRef, root }

  const nodes = [...state.collection]
  const items = nodes.flatMap((node) => (node.type === 'section' ? childrenOf(node, state) : [node]))
  // Check marks and icons share one column. It stays when nothing is checked yet, so the labels don't jump.
  const hasLeading =
    state.selectionManager.selectionMode !== 'none' || items.some((item) => (item.props as MenuItemProps).icon)

  return (
    <ul {...menuProps} ref={menuRef} className={root.styles.list()}>
      {nodes.map((node) =>
        node.type === 'section' ? (
          <MenuSection key={node.key} section={node} hasLeading={hasLeading} {...level} />
        ) : (
          <MenuItem key={node.key} item={node} hasLeading={hasLeading} {...level} />
        ),
      )}
    </ul>
  )
}

function childrenOf<T>(section: Node<T>, state: TreeState<T>) {
  return [...(state.collection.getChildren?.(section.key) ?? section.childNodes)]
}

function MenuSection<T extends object>({ section, ...rest }: LevelProps<T> & { section: Node<T>; hasLeading: boolean }) {
  const { styles } = rest.root
  const { itemProps, headingProps, groupProps } = useMenuSection({
    heading: section.rendered,
    'aria-label': section['aria-label'],
  })

  return (
    <li {...itemProps} className={styles.section()}>
      {section.rendered ? (
        <span {...headingProps} className={styles.sectionHeading()}>
          {section.rendered}
        </span>
      ) : null}
      <ul {...groupProps} className={styles.group()}>
        {childrenOf(section, rest.state).map((item) => (
          <MenuItem key={item.key} item={item} {...rest} />
        ))}
      </ul>
    </li>
  )
}

interface ItemProps<T> extends LevelProps<T> {
  item: Node<T>
  hasLeading: boolean
}

function MenuItem<T extends object>(props: ItemProps<T>) {
  const ref = useRef<HTMLElement>(null)

  return props.item.hasChildNodes ? <SubmenuItem {...props} /> : <MenuRow {...props} rowRef={ref} />
}

interface MenuRowProps<T> extends ItemProps<T> {
  rowRef: RefObject<HTMLElement | null>
  // Set on an item that opens a submenu.
  triggerProps?: Omit<AriaMenuItemProps, 'key'>
  isOpen?: boolean
}

function MenuRow<T>({ item, state, root, hasLeading, rowRef, triggerProps, isOpen }: MenuRowProps<T>) {
  const { styles } = root
  const { icon, shortcut, isDanger, href } = item.props as MenuItemProps
  const { menuItemProps, labelProps, keyboardShortcutProps, isFocused, isSelected, isDisabled } = useMenuItem(
    { ...triggerProps, key: item.key },
    state,
    rowRef,
  )

  let leading: ReactNode = icon ? <IconSlot icon={icon} /> : null
  if (isSelected) leading = <Icon icon={CheckIcon} className={styles.mark()} />

  const rowProps = {
    ...menuItemProps,
    className: cn(styles.option(), styles.item()),
    'data-focused': isFocused,
    'data-selected': isSelected,
    'data-disabled': isDisabled,
    'data-danger': isDanger,
    'data-open': isOpen,
  }
  const content = (
    <>
      {hasLeading ? <span className={styles.leading()}>{leading}</span> : null}
      <span {...labelProps} className={styles.optionLabel()}>
        {item.rendered}
      </span>
      {shortcut ? (
        <span {...keyboardShortcutProps} className={styles.shortcut()}>
          <Kbd keys={shortcut} />
        </span>
      ) : null}
      {triggerProps ? <Icon icon={ChevronRightIcon} size={14} className={styles.chevron()} /> : null}
    </>
  )

  // A real link, so it can be opened in a new tab
  if (href && !triggerProps) {
    return (
      <li role="none">
        <a {...rowProps} ref={rowRef as RefObject<HTMLAnchorElement | null>}>
          {content}
        </a>
      </li>
    )
  }

  return (
    <li {...rowProps} ref={rowRef as RefObject<HTMLLIElement | null>}>
      {content}
    </li>
  )
}

function SubmenuItem<T extends object>(props: ItemProps<T>) {
  const { item, state, menuRef, root } = props
  const rowRef = useRef<HTMLLIElement>(null)
  const submenuRef = useRef<HTMLUListElement>(null)

  const submenuState = useSubmenuTriggerState({ triggerKey: item.key }, root.state)
  const { submenuTriggerProps, submenuProps, popoverProps } = useSubmenuTrigger<T>(
    { parentMenuRef: menuRef, submenuRef, isDisabled: state.selectionManager.isDisabled(item.key) },
    submenuState,
    rowRef,
  )
  const { isMounted, isExiting } = usePresence(submenuState.isOpen, exitDuration.popover)

  return (
    <>
      <MenuRow {...props} rowRef={rowRef} triggerProps={submenuTriggerProps} isOpen={submenuState.isOpen} />
      {isMounted ? (
        <SubmenuPopover
          item={item}
          state={submenuState}
          triggerRef={rowRef}
          submenuRef={submenuRef}
          ariaProps={submenuProps}
          popoverOptions={popoverProps}
          root={root}
          isExiting={isExiting}
        />
      ) : null}
    </>
  )
}

interface SubmenuPopoverProps<T> {
  item: Node<T>
  state: SubmenuTriggerState
  triggerRef: RefObject<HTMLLIElement | null>
  submenuRef: RefObject<HTMLUListElement | null>
  ariaProps: AriaMenuOptions<T>
  popoverOptions: Pick<AriaPopoverProps, 'isNonModal' | 'shouldCloseOnInteractOutside'>
  root: MenuRoot
  isExiting: boolean
}

// The gap from the row's edge to the menu's, so the submenu starts right at the border.
const surfacePadding = 4

function SubmenuPopover<T extends object>(props: SubmenuPopoverProps<T>) {
  const { item, state, triggerRef, submenuRef, ariaProps, popoverOptions, root, isExiting } = props
  const { styles } = root

  const popoverRef = useRef<HTMLDivElement>(null)
  const treeState = useTreeState<T>({ children: item.props.children, disabledKeys: root.menuProps.disabledKeys })
  const { popoverProps, placement } = usePopover(
    {
      ...popoverOptions,
      triggerRef,
      popoverRef,
      groupRef: root.groupRef,
      placement: 'end top',
      offset: surfacePadding,
      // Lines its first row up with the row it opens from
      crossOffset: -(surfacePadding + 1),
      maxHeight: root.maxHeight,
    },
    state,
  )

  return (
    <Overlay portalContainer={root.groupRef.current ?? undefined}>
      <div
        {...popoverProps}
        ref={popoverRef}
        className={cn(listbox().popover(), styles.popover(), styles.submenu(), root.className)}
        data-placement={placement}
        data-exiting={isExiting}
      >
        <MenuList ariaProps={{ ...ariaProps, ...root.menuProps }} menuRef={submenuRef} state={treeState} root={root} />
      </div>
    </Overlay>
  )
}
