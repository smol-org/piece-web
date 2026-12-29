import { Slider } from '@/components/slider'
import type { Demo, PropSpec, PropValue, Values } from '../lib/demo'
import { SegmentedControl } from './controls/segmented-control'
import { SelectControl } from './controls/select-control'
import { TextControl } from './controls/text-control'
import { ToggleControl } from './controls/toggle-control'

// More than this doesn't fit next to each other in one column.
// What fits one grid column, counting each option's padding as three characters
const isShort = (options: readonly string[]) => options.length <= 4 && options.join('').length + options.length * 3 <= 26

interface PropControlsProps {
  demo: Demo
  values: Values
  onChange: (values: Values) => void
}

export function PropControls({ demo, values, onChange }: PropControlsProps) {
  const visible = Object.entries(demo.props).filter(([, spec]) => !spec.showWhen || spec.showWhen(values))
  if (visible.length === 0) return null

  return (
    <div className="grid grid-cols-1 items-end gap-x-6 gap-y-4 border-t border-border p-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map(([name, spec]) => (
        <Control key={name} name={name} spec={spec} value={values[name]} onChange={(value) => onChange({ ...values, [name]: value })} />
      ))}
    </div>
  )
}

interface ControlProps {
  name: string
  spec: PropSpec
  value: PropValue | undefined
  onChange: (value: PropValue) => void
}

function Control({ name, spec, value, onChange }: ControlProps) {
  const label = spec.label ?? name
  switch (spec.kind) {
    case 'enum':
      return isShort(spec.options) ? (
        <SegmentedControl label={label} value={String(value)} options={spec.options} onChange={onChange} />
      ) : (
        <SelectControl label={label} value={String(value)} options={spec.options} onChange={onChange} />
      )
    case 'boolean':
      return (
        <div className="flex h-8 items-center">
          <ToggleControl label={label} checked={value === true} onChange={onChange} />
        </div>
      )
    case 'text':
      return <TextControl label={label} value={String(value ?? '')} onChange={onChange} />
    case 'number':
      return (
        <Slider
          label={label}
          showOutput
          minValue={spec.min}
          maxValue={spec.max}
          value={Number(value)}
          onChange={(next) => onChange(Array.isArray(next) ? (next[0] ?? spec.min) : next)}
          className="w-full"
        />
      )
  }
}
