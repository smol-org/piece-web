import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Merges class names and resolves Tailwind conflicts, wired to our custom
 * radius and color scale so values like `rounded-xl` or `bg-primary` merge
 * correctly instead of both surviving.
 */
export const cn = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
      color: ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'focus', 'thumb'],
      ease: ['out-cubic', 'in-cubic', 'out-quint', 'in-quint', 'out-quad', 'out-expo', 'out-back'],
    },
  },
})
