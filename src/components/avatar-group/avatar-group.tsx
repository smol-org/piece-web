import { Children, cloneElement, isValidElement } from 'react'
import { cn } from '@/utils/cn'
import { Avatar } from '@/components/avatar'
import { avatarGroup } from './avatar-group.styles'
import type { AvatarProps } from '@/components/avatar'
import type { AvatarGroupProps } from './avatar-group.types'

export function AvatarGroup(props: AvatarGroupProps) {
  const { children, max = 5, size, className, renderCount } = props

  const items = Children.toArray(children).filter(isValidElement)
  const visible = items.slice(0, max)
  const overflowCount = items.length - visible.length

  return (
    <div className={cn(avatarGroup(), className)}>
      {visible.map((child, index) =>
        isValidElement<{ size?: AvatarProps['size']; isBordered?: boolean }>(child)
          ? cloneElement(child, {
              size: child.props.size ?? size,
              isBordered: child.props.isBordered ?? true,
              key: child.key ?? index,
            })
          : child,
      )}
      {overflowCount > 0 ? (
        renderCount ? (
          renderCount(overflowCount)
        ) : (
          <Avatar icon={<span className="text-xs font-medium">{`+${overflowCount}`}</span>} size={size} isBordered />
        )
      ) : null}
    </div>
  )
}
