import { MailIcon } from '@/icons'
import { Icon } from '@/components/icon'
import { Input } from '@/components/input'
import { boolProp, defineDemo, enumProp, numberProp, radii, textProp, threeSizes } from '../lib/demo'

export const inputDemo = defineDemo({
  component: 'Input',
  description: 'A single line of text. Put the label above it, never only a placeholder.',
  hook: 'useTextField',
  props: {
    variant: enumProp(['flat', 'flat-strong', 'faded', 'outline', 'underline'], 'flat'),
    size: enumProp(threeSizes, 'md'),
    radius: enumProp(radii, 'lg'),
    label: textProp('Email'),
    placeholder: textProp('', { initial: 'you@example.com' }),
    description: textProp(''),
    startContent: boolProp(false, { initial: true, type: 'ReactNode', code: (on) => (on ? 'startContent={<Icon icon={MailIcon} />}' : null) }),
    isClearable: boolProp(false, { initial: true }),
    type: enumProp(['text', 'password'], 'text'),
    maxLength: numberProp(0, 0, 200, { code: (max) => (max ? `maxLength={${max}}` : null) }),
    showCounter: boolProp(),
    isRequired: boolProp(),
    fullWidth: boolProp(),
    isInvalid: boolProp(false, { code: (on) => (on ? 'isInvalid\n  errorMessage="Enter a valid email"' : null) }),
    isReadOnly: boolProp(),
    isDisabled: boolProp(),
  },
  exampleLayout: 'stack',
  Preview: ({ values }) => (
    <Input
      variant={values.variant}
      size={values.size}
      radius={values.radius}
      label={values.label}
      placeholder={values.placeholder}
      description={values.description || undefined}
      startContent={values.startContent ? <Icon icon={MailIcon} size={16} /> : undefined}
      isClearable={values.isClearable}
      type={values.type}
      maxLength={values.maxLength || undefined}
      showCounter={values.showCounter}
      isRequired={values.isRequired}
      fullWidth={values.fullWidth}
      isInvalid={values.isInvalid}
      errorMessage={values.isInvalid ? 'Enter a valid email' : undefined}
      isReadOnly={values.isReadOnly}
      isDisabled={values.isDisabled}
      className={values.fullWidth ? 'w-full' : 'w-72'}
    />
  ),
})
