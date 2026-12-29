import { Chip } from '@/components/chip'
import { Field } from '@/components/field'
import { boolProp, defineDemo, textProp } from '../lib/demo'

export const fieldDemo = defineDemo({
  component: 'Field',
  description: 'The label and helper text around a control of your own, matching Input and Select. They already have one built in.',
  hook: 'useField',
  props: {
    label: textProp('', { initial: 'Tags', type: 'ReactNode' }),
    description: textProp('', { initial: 'Shown on the server card.', type: 'ReactNode' }),
    errorMessage: textProp('', { type: 'ReactNode' }),
    counter: textProp('', { initial: '2 / 5', type: 'ReactNode' }),
    isRequired: boolProp(),
    hideRequiredMark: boolProp(),
    isDisabled: boolProp(),
    fullWidth: boolProp(),
  },
  examples: [],
  code: (values) =>
    `<Field\n  label="${values.label}"${values.description ? `\n  description="${values.description}"` : ''}${values.errorMessage ? `\n  errorMessage="${values.errorMessage}"` : ''}${values.counter ? `\n  counter="${values.counter}"` : ''}${values.isRequired ? '\n  isRequired' : ''}${values.hideRequiredMark ? '\n  hideRequiredMark' : ''}${values.isDisabled ? '\n  isDisabled' : ''}${values.fullWidth ? '\n  fullWidth' : ''}\n>\n  {(controlProps) => <TagPicker {...controlProps} />}\n</Field>`,
  Preview: ({ values }) => (
    <Field
      label={values.label}
      description={values.description || undefined}
      errorMessage={values.errorMessage || undefined}
      counter={values.counter || undefined}
      isRequired={values.isRequired}
      hideRequiredMark={values.hideRequiredMark}
      isDisabled={values.isDisabled}
      fullWidth={values.fullWidth}
      className={values.fullWidth ? undefined : 'w-72'}
    >
      {(controlProps) => (
        <div {...controlProps} role="group" className="flex gap-2 rounded-lg bg-content2 p-2">
          <Chip size="sm" variant="faded">
            Survival
          </Chip>
          <Chip size="sm" variant="faded">
            Modded
          </Chip>
        </div>
      )}
    </Field>
  ),
})
