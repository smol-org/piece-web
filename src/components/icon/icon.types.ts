import type { ReactNode, SVGProps } from 'react'

export type IconVariant = 'stroke' | 'solid' | 'duotone'

export interface IconMarkup {
  viewBox: string
  body: string
}

// One of the exports from piece-web's icon set, like CloseIcon.
export type IconData = Record<IconVariant, IconMarkup>

// What every `icon` prop takes: icon data, drawn at the size that fits there, or any node.
export type IconLike = IconData | ReactNode

type SvgAttributes = Omit<
  SVGProps<SVGSVGElement>,
  'ref' | 'children' | 'dangerouslySetInnerHTML' | 'viewBox' | 'width' | 'height' | 'aria-label' | 'className'
>

export interface IconProps extends SvgAttributes {
  icon: IconData
  variant?: IconVariant
  // In pixels. A size-* class overrides it.
  size?: number
  // Icons are hidden from screen readers unless labelled. Label one only when nothing
  // next to it already says what it means.
  'aria-label'?: string
  className?: string
}
