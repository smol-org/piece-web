import { Select, SelectItem } from '@/components/select'

interface SelectControlProps<T extends string> {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}

export function SelectControl<T extends string>({ label, value, options, onChange }: SelectControlProps<T>) {
  return (
    <Select label={label} value={value} onChange={(key) => onChange(key as T)} size="sm" fullWidth>
      {options.map((option) => (
        <SelectItem key={option}>{option}</SelectItem>
      ))}
    </Select>
  )
}
