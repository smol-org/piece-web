import { useId } from 'react-aria'

interface CounterOptions {
  isShown: boolean | undefined
  length: number
  maxLength: number | undefined
  describedBy: string | undefined
}

// The counter text, and the ids that let a screen reader read it out with the control.
export function useCounter({ isShown, length, maxLength, describedBy }: CounterOptions) {
  const counterId = useId()
  if (!isShown) return { counter: undefined, counterId: undefined, describedBy }
  return {
    counter: maxLength === undefined ? String(length) : `${length} / ${maxLength}`,
    counterId,
    describedBy: describedBy ? `${describedBy} ${counterId}` : counterId,
  }
}
