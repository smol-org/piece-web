import type { AriaLinkProps } from 'react-aria'
import type { ReactNode } from 'react'

interface LinkSharedProps extends AriaLinkProps {
  size?: 'sm' | 'md' | 'lg'
  underline?: 'none' | 'always' | 'hover'
  isDisabled?: boolean
  className?: string
}

// Icon-only links (social icons, etc.) drop their visible text, so an
// aria-label becomes mandatory instead of optional.
export type LinkProps = LinkSharedProps &
  (
    | { isIconOnly?: false; children: ReactNode }
    | { isIconOnly: true; children: ReactNode; 'aria-label': string }
  )
