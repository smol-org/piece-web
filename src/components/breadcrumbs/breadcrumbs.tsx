import { Fragment, useRef } from 'react'
import { mergeProps, useBreadcrumbItem, useBreadcrumbs, useFocusRing, useHover } from 'react-aria'
import { Button } from '@/components/button'
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@/components/dropdown'
import { Icon } from '@/components/icon'
import { MoreHorizontalIcon } from '@/icons'
import { cn } from '@/utils/cn'
import { breadcrumbs } from './breadcrumbs.styles'
import type { Key } from 'react-aria'
import type { BreadcrumbItemData, BreadcrumbsProps } from './breadcrumbs.types'

export function Breadcrumbs(props: BreadcrumbsProps) {
  const { items, onAction, maxItems, className } = props
  const { navProps } = useBreadcrumbs({})

  const styles = breadcrumbs()
  const separator = (
    <span className={styles.separator()} aria-hidden="true">
      /
    </span>
  )

  // The first crumb and the current page always show
  const hiddenCount = maxItems === undefined ? 0 : Math.max(0, items.length - Math.max(2, maxItems))
  const hidden = items.slice(1, 1 + hiddenCount)

  return (
    <nav {...navProps} className={cn(styles.base(), className)}>
      {items.map((item, index) => {
        if (index > 0 && index <= hiddenCount) return null
        const isCurrent = index === items.length - 1

        return (
          <Fragment key={item.key}>
            <BreadcrumbLink item={item} isCurrent={isCurrent} onAction={onAction} styles={styles} />
            {isCurrent ? null : separator}
            {index === 0 && hiddenCount > 0 ? (
              <>
                <HiddenCrumbs items={hidden} onAction={onAction} className={styles.more()} />
                {separator}
              </>
            ) : null}
          </Fragment>
        )
      })}
    </nav>
  )
}

interface HiddenCrumbsProps {
  items: BreadcrumbItemData[]
  onAction?: (key: Key) => void
  className: string
}

function HiddenCrumbs({ items, onAction, className }: HiddenCrumbsProps) {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button isIconOnly variant="light" color="default" size="sm" aria-label="More pages" className={className}>
          <Icon icon={MoreHorizontalIcon} />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="More pages" onAction={onAction}>
        {items.map((item) => (
          <DropdownItem key={item.key} href={item.href}>
            {item.isIconOnly ? item['aria-label'] : item.title}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  )
}

interface BreadcrumbLinkProps {
  item: BreadcrumbItemData
  isCurrent: boolean
  onAction?: (key: Key) => void
  styles: ReturnType<typeof breadcrumbs>
}

function BreadcrumbLink({ item, isCurrent, onAction, styles }: BreadcrumbLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { itemProps } = useBreadcrumbItem(
    {
      children: item.title,
      href: item.href,
      isCurrent,
      onPress: () => onAction?.(item.key),
      'aria-label': item.isIconOnly ? item['aria-label'] : undefined,
    },
    ref,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled: isCurrent })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <a
      {...mergeProps(itemProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.item()}
      data-hover={isHovered}
      data-current={isCurrent}
      data-focus-visible={isFocusVisible}
    >
      {item.title}
    </a>
  )
}
