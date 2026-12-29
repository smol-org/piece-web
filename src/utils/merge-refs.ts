import type { Ref, RefCallback } from 'react'

// react-aria needs its own RefObject to read the DOM node, but the caller
// might also pass a ref in. This keeps both in sync without picking one.
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined | null>): RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(node)
      } else if (ref && 'current' in ref) {
        ;(ref as { current: T | null }).current = node
      }
    }
  }
}
