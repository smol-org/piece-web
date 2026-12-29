import type { IconLike } from '@/components/icon'
import type { Color } from '@/types/shared'

export type ToastPlacement = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'

export interface ToastAction {
  label: string
  // The toast closes after this runs.
  onPress: () => void
}

export interface ToastContent {
  title: string
  description?: string
  color?: Color
  // Replaces the one that comes with the color. Null leaves it out.
  icon?: IconLike
  // Shows a spinner instead of the icon, and keeps the toast until it's updated or dismissed.
  isLoading?: boolean
  action?: ToastAction
}

export interface ToastOptions {
  // In milliseconds, null to keep it until dismissed. 5000 by default, 10000 with an action.
  timeout?: number | null
  onClose?: () => void
}

export interface ToastPromiseMessages<T> {
  loading: ToastContent
  success: ToastContent | ((value: T) => ToastContent)
  error: ToastContent | ((error: unknown) => ToastContent)
}

export interface ToastProviderProps {
  placement?: ToastPlacement
  className?: string
}
