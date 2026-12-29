import { exitDuration } from '@/styles/motion'
import type { ToastContent, ToastOptions, ToastPromiseMessages } from './toast.types'

export interface ToastEntry {
  key: string
  content: ToastContent
  // Its place in the pile, the highest is in front. The list itself keeps the order they arrived in,
  // since moving one in the DOM would play its neighbours' enter motion again.
  rank: number
  onClose?: () => void
  // Closed, and still on screen for its exit animation.
  isLeaving: boolean
}

interface Countdown {
  remaining: number
  startedAt: number
  timer?: ReturnType<typeof setTimeout>
}

// Module level, not a React context, so a toast can be shown from anywhere, like a query client's
// error handler. react-stately's ToastQueue can't change a toast that's already up.
let entries: readonly ToastEntry[] = []
let nextId = 0
let topRank = 0
let isPaused = false
const countdowns = new Map<string, Countdown>()
const listeners = new Set<() => void>()

function setEntries(next: readonly ToastEntry[]) {
  entries = next
  for (const listener of listeners) listener()
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const getEntries = () => entries

function run(key: string, countdown: Countdown) {
  countdown.startedAt = Date.now()
  countdown.timer = setTimeout(() => dismissToast(key), countdown.remaining)
}

function startCountdown(key: string, content: ToastContent, timeout: number | null | undefined) {
  clearTimeout(countdowns.get(key)?.timer)
  countdowns.delete(key)
  const duration = timeout !== undefined ? timeout : content.isLoading ? null : content.action ? 10_000 : 5000
  if (duration === null) return
  const countdown: Countdown = { remaining: duration, startedAt: 0 }
  countdowns.set(key, countdown)
  if (!isPaused) run(key, countdown)
}

export function pauseAll() {
  if (isPaused) return
  isPaused = true
  for (const countdown of countdowns.values()) {
    clearTimeout(countdown.timer)
    countdown.remaining -= Date.now() - countdown.startedAt
  }
}

export function resumeAll() {
  if (!isPaused) return
  isPaused = false
  for (const [key, countdown] of countdowns) run(key, countdown)
}

const isShowing = (id: string) => entries.some((entry) => entry.key === id && !entry.isLeaving)

// Returns an id for updateToast and dismissToast.
export function addToast(content: ToastContent, options: ToastOptions = {}): string {
  const key = `toast-${nextId++}`
  setEntries([{ key, content, rank: ++topRank, onClose: options.onClose, isLeaving: false }, ...entries])
  startCountdown(key, content, options.timeout)
  return key
}

// Replaces the whole content and starts the timeout over. Does nothing once the toast is gone.
export function updateToast(id: string, content: ToastContent, options: ToastOptions = {}) {
  const current = entries.find((entry) => entry.key === id && !entry.isLeaving)
  if (!current) return
  // How it ended would go unseen inside a closed pile. While someone is on the pile it's open, so nothing moves.
  const isRaised = current.content.isLoading && !content.isLoading && !isPaused
  const updated: ToastEntry = {
    ...current,
    content,
    rank: isRaised ? ++topRank : current.rank,
    onClose: options.onClose ?? current.onClose,
  }
  setEntries(entries.map((entry) => (entry.key === id ? updated : entry)))
  startCountdown(id, content, options.timeout)
}

export function dismissToast(id: string) {
  const closed = entries.find((entry) => entry.key === id)
  if (!closed || closed.isLeaving) return
  clearTimeout(countdowns.get(id)?.timer)
  countdowns.delete(id)
  setEntries(entries.map((entry) => (entry.key === id ? { ...entry, isLeaving: true } : entry)))
  setTimeout(() => setEntries(entries.filter((entry) => entry.key !== id)), exitDuration.surface)
  closed.onClose?.()
}

// One toast that goes from loading to how it ended. The promise stays the caller's to handle.
export function toastPromise<T>(
  promise: Promise<T>,
  { loading, success, error }: ToastPromiseMessages<T>,
  options?: ToastOptions,
): string {
  const id = addToast({ ...loading, isLoading: true })
  promise.then(
    (value) => updateToast(id, { color: 'success', ...(typeof success === 'function' ? success(value) : success) }, options),
    (reason: unknown) => {
      const content: ToastContent = { color: 'danger', ...(typeof error === 'function' ? error(reason) : error) }
      // Closing the loading toast shouldn't hide that it failed
      if (isShowing(id)) updateToast(id, content, options)
      else addToast(content, options)
    },
  )
  return id
}
