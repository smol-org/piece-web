import { ChevronRightIcon, PlusIcon } from '@/icons'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { boolProp, colors, defineDemo, enumProp, fourSizes, radii, textProp } from '../lib/demo'

export const buttonDemo = defineDemo({
  component: 'Button',
  description: 'For an action the user starts, like saving or opening something. Solid for the one main action in a view, faded or light for the rest.',
  hook: 'useButton',
  accessibility: 'An icon-only button has no text to name it, so isIconOnly makes aria-label required.',
  props: {
    variant: enumProp(['solid', 'faded', 'outline', 'light'], 'solid'),
    color: enumProp(colors, 'default', { initial: 'primary' }),
    size: enumProp(fourSizes, 'md'),
    radius: enumProp(radii, 'lg'),
    label: textProp('Click me', { isChildren: true }),
    isIconOnly: boolProp(false, { code: (on) => (on ? 'isIconOnly aria-label="Add"' : null) }),
    startContent: boolProp(false, { type: 'ReactNode', code: (on) => (on ? 'startContent={<Icon icon={PlusIcon} />}' : null) }),
    endContent: boolProp(false, { type: 'ReactNode', code: (on) => (on ? 'endContent={<Icon icon={ChevronRightIcon} />}' : null) }),
    fullWidth: boolProp(),
    isLoading: boolProp(),
    loadingPlacement: enumProp(['start', 'end'], 'start', { showWhen: (values) => values.isLoading === true }),
    spinnerVariant: enumProp(['ring', 'arc', 'spokes', 'dots', 'pieces'], 'ring', { showWhen: (values) => values.isLoading === true }),
    isDisabled: boolProp(),
  },
  exampleLabel: 'label',
  Preview: ({ values }) => {
    const shared = {
      variant: values.variant,
      color: values.color,
      size: values.size,
      radius: values.radius,
      isDisabled: values.isDisabled,
      isLoading: values.isLoading,
      spinnerVariant: values.spinnerVariant,
    }
    if (values.isIconOnly) {
      return (
        <Button {...shared} isIconOnly aria-label="Add">
          <Icon icon={PlusIcon} size={18} />
        </Button>
      )
    }
    const button = (
      <Button
        {...shared}
        fullWidth={values.fullWidth}
        loadingPlacement={values.loadingPlacement}
        startContent={values.startContent ? <Icon icon={PlusIcon} size={18} /> : undefined}
        endContent={values.endContent ? <Icon icon={ChevronRightIcon} size={18} /> : undefined}
      >
        {values.label}
      </Button>
    )
    return values.fullWidth ? <div className="w-80">{button}</div> : button
  },
})
