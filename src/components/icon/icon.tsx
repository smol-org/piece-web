import { useMemo } from 'react'
import { cn } from '@/utils/cn'
import { icon as iconStyles } from './icon.styles'
import type { IconProps } from './icon.types'

export function Icon({ icon, variant = 'stroke', size = 16, className, ...restProps }: IconProps) {
  const { viewBox, body } = icon[variant]
  const label = restProps['aria-label']
  // A new object each render makes React rebuild the path, and a press on it then loses its click
  const markup = useMemo(() => ({ __html: body }), [body])

  return (
    <svg
      {...restProps}
      viewBox={viewBox}
      width={size}
      height={size}
      className={cn(iconStyles(), className)}
      role={label ? 'img' : undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
      // The markup comes from this repo's own icon set, checked by piece-icons, never from users.
      dangerouslySetInnerHTML={markup}
    />
  )
}
