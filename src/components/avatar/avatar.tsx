import { forwardRef, useEffect, useState } from 'react'
import { cn } from '@/utils/cn'
import { avatar } from './avatar.styles'
import type { AvatarProps } from './avatar.types'
import { IconSlot } from '@/components/icon'
import { UserIcon } from '@/icons'

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
  const { src, name, icon, alt, size, radius, color, isBordered, className, onError, ...restProps } = props
  const [hasError, setHasError] = useState(false)

  // Reset the fallback whenever the image source changes, otherwise a
  // previously broken src leaves the avatar stuck on the fallback forever.
  useEffect(() => {
    setHasError(false)
  }, [src])

  const showImage = Boolean(src) && !hasError
  const fallbackLabel = showImage ? undefined : (alt ?? name)

  return (
    <span
      ref={ref}
      role={fallbackLabel ? 'img' : undefined}
      aria-label={fallbackLabel}
      className={cn(avatar({ size, radius, color, isBordered }), className)}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? name ?? ''}
          className="size-full object-cover"
          onError={(event) => {
            setHasError(true)
            onError?.(event)
          }}
          {...restProps}
        />
      ) : name ? (
        <span aria-hidden="true">{getInitials(name)}</span>
      ) : (
        <IconSlot icon={icon ?? UserIcon} variant="solid" className="size-3/5" />
      )}
    </span>
  )
})

Avatar.displayName = 'Avatar'
