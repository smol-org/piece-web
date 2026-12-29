import { createElement } from 'react'
import type { ComponentType, ReactNode } from 'react'
import type { Color } from '@/types/shared'

export type PropValue = string | number | boolean
export type Values = Record<string, PropValue>

interface PropShared<T extends PropValue> {
  // The library's own default, left out of the generated code and shown in the props table.
  default: T
  // What the playground starts with, when it differs from the default.
  initial?: T
  // Overrides the props table's type column, e.g. ReactNode for a boolean that stands in for an icon.
  type?: string
  // Control label for playground-only toggles. Real props are labelled with their name.
  label?: string
  // Not a real prop: only changes the preview, so it stays out of the code and the props table.
  demoOnly?: boolean
  // Writes the prop into the generated code, or leaves it out with null. Method syntax so a
  // narrow enum's callback still fits the wide PropSpec type.
  code?(value: T): string | null
  showWhen?: (values: Values) => boolean
}

export interface EnumProp<T extends string = string> extends PropShared<T> {
  kind: 'enum'
  options: readonly T[]
}

export interface BoolProp extends PropShared<boolean> {
  kind: 'boolean'
}

export interface TextProp extends PropShared<string> {
  kind: 'text'
  isChildren?: boolean
}

export interface NumberProp extends PropShared<number> {
  kind: 'number'
  min: number
  max: number
}

export type PropSpec = EnumProp | BoolProp | TextProp | NumberProp
export type Specs = Record<string, PropSpec>

export type ValuesOf<P extends Specs> = {
  [K in keyof P]: P[K] extends EnumProp<infer T> ? T : P[K] extends BoolProp ? boolean : P[K] extends NumberProp ? number : string
}

type Extra<S extends PropSpec> = Partial<Omit<S, 'kind' | 'default' | 'options' | 'min' | 'max'>>

export function enumProp<const T extends string>(options: readonly T[], defaultValue: T, extra: Extra<EnumProp<T>> = {}): EnumProp<T> {
  return { kind: 'enum', options, default: defaultValue, ...extra }
}

export function boolProp(defaultValue = false, extra: Extra<BoolProp> = {}): BoolProp {
  return { kind: 'boolean', default: defaultValue, ...extra }
}

export function textProp(defaultValue: string, extra: Extra<TextProp> = {}): TextProp {
  return { kind: 'text', default: defaultValue, ...extra }
}

export function numberProp(defaultValue: number, min: number, max: number, extra: Extra<NumberProp> = {}): NumberProp {
  return { kind: 'number', default: defaultValue, min, max, ...extra }
}

export const colors: readonly Color[] = ['default', 'primary', 'secondary', 'success', 'warning', 'danger']
export const radii = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const
export const threeSizes = ['sm', 'md', 'lg'] as const
export const fourSizes = ['sm', 'md', 'lg', 'xl'] as const

export interface DemoDefinition<P extends Specs> {
  // The JSX tag the generated code uses.
  component: string
  description: string
  // The react-aria hook behind it, for the accessibility section.
  hook?: string
  accessibility?: string
  props: P
  Preview: ComponentType<{ values: ValuesOf<P> }>
  code?: (values: ValuesOf<P>) => string
  // Enum props to show one example per option for. Defaults to the visual ones the demo has.
  examples?: (keyof P & string)[]
  // A text prop each example sets to its option's name, so a row of buttons reads "Solid, Faded, ...".
  exampleLabel?: keyof P & string
  // Inputs and other wide previews stack their examples instead of lining them up.
  exampleLayout?: 'inline' | 'stack'
}

export interface Demo {
  component: string
  description: string
  hook?: string
  accessibility?: string
  props: Specs
  initialValues: Values
  render: (values: Values) => ReactNode
  code: (values: Values) => string
  examples: string[]
  exampleLabel?: string
  exampleLayout: 'inline' | 'stack'
}

const exampleKeys = ['variant', 'color', 'size', 'radius', 'shadow', 'placement', 'orientation', 'underline', 'trend']

export function defineDemo<P extends Specs>(definition: DemoDefinition<P>): Demo {
  const { Preview, props } = definition
  // Values only ever come from initialValues and the controls, both built from these same specs.
  const typed = (values: Values) => values as ValuesOf<P>
  const initialValues: Values = Object.fromEntries(
    Object.entries(props).map(([name, spec]) => [name, spec.initial !== undefined ? spec.initial : spec.default]),
  )

  return {
    component: definition.component,
    description: definition.description,
    hook: definition.hook,
    accessibility: definition.accessibility,
    props,
    initialValues,
    render: (values) => createElement(Preview, { values: typed(values) }),
    code: (values) => (definition.code ? definition.code(typed(values)) : jsx(definition.component, props, values)),
    examples:
      definition.examples ??
      exampleKeys.filter((key) => {
        const spec = props[key]
        return spec?.kind === 'enum' && !spec.demoOnly
      }),
    exampleLabel: definition.exampleLabel,
    exampleLayout: definition.exampleLayout ?? 'inline',
  }
}

// Builds `<Component ...>` from the props that differ from their defaults, like the old buildCode functions did.
export function jsx(component: string, props: Specs, values: Values, extra: string[] = []): string {
  const attributes: string[] = []
  let children: string | null = null

  for (const [name, spec] of Object.entries(props)) {
    if (spec.demoOnly || (spec.showWhen && !spec.showWhen(values))) continue
    const value = values[name]
    if (value === undefined) continue
    if (spec.code) {
      // The cast is safe: values[name] was set from this same spec.
      const written = (spec.code as (value: PropValue) => string | null)(value)
      if (written) attributes.push(written)
    } else if (spec.kind === 'text' && spec.isChildren) {
      children = String(value)
    } else if (value !== spec.default) {
      if (typeof value === 'boolean') attributes.push(value ? name : `${name}={false}`)
      else if (typeof value === 'number') attributes.push(`${name}={${value}}`)
      else attributes.push(`${name}="${value}"`)
    }
  }
  attributes.push(...extra)

  const oneLine = attributes.length <= 2 && attributes.join(' ').length <= 48
  const open = attributes.length === 0 ? `<${component}` : oneLine ? `<${component} ${attributes.join(' ')}` : `<${component}\n  ${attributes.join('\n  ')}\n`

  if (children === null || children === '') return oneLine ? `${open} />` : `${open}/>`
  return oneLine ? `${open}>${children}</${component}>` : `${open}>\n  ${children}\n</${component}>`
}

export interface ApiRow {
  name: string
  type: string
  defaultValue: string
}

export function apiRows(props: Specs): ApiRow[] {
  return Object.entries(props)
    .filter(([, spec]) => !spec.demoOnly)
    .map(([name, spec]) => {
      const isChildren = spec.kind === 'text' && spec.isChildren
      const type =
        spec.type ??
        (spec.kind === 'enum' ? spec.options.map((option) => `'${option}'`).join(' | ') : spec.kind === 'text' ? 'string' : spec.kind)
      let defaultValue = '-'
      if (isChildren || spec.code) defaultValue = '-'
      else if (spec.kind === 'enum') defaultValue = `'${spec.default}'`
      else if (spec.kind === 'text') defaultValue = spec.default === '' ? '-' : `'${spec.default}'`
      else defaultValue = String(spec.default)
      return { name: isChildren ? 'children' : name, type: isChildren ? 'ReactNode' : type, defaultValue }
    })
}
