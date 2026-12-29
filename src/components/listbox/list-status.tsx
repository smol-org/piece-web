import type { ReactNode } from 'react'
import { listbox } from './listbox.styles'

interface ListStatusProps {
  isEmpty: boolean
  emptyContent: ReactNode
  isLoading: boolean | undefined
  loadError: ReactNode
}

// The line under or in place of a popup list's options: why there are none, or what went wrong.
export function ListStatus({ isEmpty, emptyContent, isLoading, loadError }: ListStatusProps) {
  const styles = listbox()

  if (loadError && !isLoading) {
    return (
      <div role="alert" className={styles.status()} data-error="true">
        {loadError}
      </div>
    )
  }
  if (!isEmpty) return null
  return (
    <div role="status" className={styles.status()}>
      {isLoading ? 'Loading...' : emptyContent}
    </div>
  )
}
