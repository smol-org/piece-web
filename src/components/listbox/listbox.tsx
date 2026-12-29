import { useRef } from 'react'
import { mergeProps, useHover, useListBox, useListBoxSection, useOption } from 'react-aria'
import type { ListState, Node } from 'react-stately'
import { Icon } from '@/components/icon'
import { CheckIcon } from '@/icons'
import { listbox } from './listbox.styles'
import type { ListBoxStyles } from './listbox.styles'
import type { ListBoxProps } from './listbox.types'

export function ListBox<T>({ state, listBoxProps, listBoxRef, status }: ListBoxProps<T>) {
  const { listBoxProps: ariaListBoxProps } = useListBox(listBoxProps, state, listBoxRef)
  const styles = listbox()

  // The list stays when it's empty, the combobox input points at it by id
  return (
    <>
      <ul {...ariaListBoxProps} ref={listBoxRef} className={styles.list()}>
        {[...state.collection].map((node) =>
          node.type === 'section' ? (
            <ListBoxSection key={node.key} section={node} state={state} styles={styles} />
          ) : (
            <ListBoxOption key={node.key} item={node} state={state} styles={styles} />
          ),
        )}
      </ul>
      {status}
    </>
  )
}

interface PartProps<T> {
  state: ListState<T>
  styles: ListBoxStyles
}

function ListBoxSection<T>({ section, state, styles }: PartProps<T> & { section: Node<T> }) {
  const { itemProps, headingProps, groupProps } = useListBoxSection({
    heading: section.rendered,
    'aria-label': section['aria-label'],
  })

  return (
    <li {...itemProps} className={styles.section()}>
      {section.rendered ? (
        <span {...headingProps} className={styles.sectionHeading()}>
          {section.rendered}
        </span>
      ) : null}
      <ul {...groupProps} className={styles.group()}>
        {[...(state.collection.getChildren?.(section.key) ?? section.childNodes)].map((item) => (
          <ListBoxOption key={item.key} item={item} state={state} styles={styles} />
        ))}
      </ul>
    </li>
  )
}

function ListBoxOption<T>({ item, state, styles }: PartProps<T> & { item: Node<T> }) {
  const ref = useRef<HTMLLIElement>(null)
  const { optionProps, labelProps, isSelected, isFocused, isDisabled } = useOption({ key: item.key }, state, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })

  return (
    <li
      {...mergeProps(optionProps, hoverProps)}
      ref={ref}
      className={styles.option()}
      data-selected={isSelected}
      data-focused={isFocused}
      data-hover={isHovered}
      data-disabled={isDisabled}
    >
      <span {...labelProps} className={styles.optionLabel()}>
        {item.rendered}
      </span>
      {isSelected ? <Icon icon={CheckIcon} className={styles.optionIcon()} /> : null}
    </li>
  )
}
