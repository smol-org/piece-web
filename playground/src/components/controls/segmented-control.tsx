import { useId } from 'react'
import { Segmented } from '@/components/segmented'

interface SegmentedControlProps<T extends string> {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({ label, value, options, onChange }: SegmentedControlProps<T>) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <span id={labelId} className="text-sm font-medium text-foreground">
        {label}
      </span>
      <Segmented
        aria-labelledby={labelId}
        items={options.map((option) => ({ key: option, title: option }))}
        value={value}
        onChange={onChange}
        size="sm"
        fullWidth
      />
    </div>
  )
}
