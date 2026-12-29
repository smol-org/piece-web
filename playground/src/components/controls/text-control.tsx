import { Input } from '@/components/input'

interface TextControlProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export function TextControl({ label, value, onChange }: TextControlProps) {
  return <Input label={label} value={value} onChange={onChange} size="sm" fullWidth />
}
