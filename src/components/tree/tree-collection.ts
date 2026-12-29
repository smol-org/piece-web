import type { Collection, Key, Node } from 'react-stately'
import type { TreeItem } from './tree.types'

export const canExpand = (item: TreeItem) => item.children !== undefined || item.hasChildren === true

// The items that show, in order. useTreeState's own collection has no getChildren, and
// useTreeItem breaks on nested items without it.
export class TreeCollection implements Collection<Node<TreeItem>> {
  private nodes = new Map<Key, Node<TreeItem>>()
  private keys: Key[] = []
  private positions = new Map<Key, number>()

  constructor(items: TreeItem[], expandedKeys: Set<Key>) {
    this.add(items, expandedKeys, 0, null)
    this.keys = [...this.nodes.keys()]
    this.keys.forEach((key, position) => this.positions.set(key, position))
  }

  private add(items: TreeItem[], expandedKeys: Set<Key>, level: number, parentKey: Key | null) {
    items.forEach((item, index) => {
      const isOpen = expandedKeys.has(item.key)
      this.nodes.set(item.key, {
        type: 'item',
        key: item.key,
        value: item,
        level,
        index,
        parentKey,
        // Siblings, unlike getKeyBefore and getKeyAfter
        prevKey: items[index - 1]?.key ?? null,
        nextKey: items[index + 1]?.key ?? null,
        firstChildKey: isOpen ? (item.children?.[0]?.key ?? null) : null,
        hasChildNodes: canExpand(item),
        childNodes: [],
        rendered: item.title,
        textValue: item.title,
        props: {},
      })
      if (isOpen && item.children) this.add(item.children, expandedKeys, level + 1, item.key)
    })
  }

  get size() {
    return this.nodes.size
  }

  [Symbol.iterator]() {
    return this.nodes.values()
  }

  getKeys() {
    return this.nodes.keys()
  }

  getItem(key: Key) {
    return this.nodes.get(key) ?? null
  }

  at(position: number) {
    const key = this.keys[position]
    return key === undefined ? null : this.getItem(key)
  }

  getKeyBefore(key: Key) {
    return this.at((this.positions.get(key) ?? 0) - 1)?.key ?? null
  }

  getKeyAfter(key: Key) {
    return this.at((this.positions.get(key) ?? this.keys.length) + 1)?.key ?? null
  }

  getFirstKey() {
    return this.keys[0] ?? null
  }

  getLastKey() {
    return this.keys.at(-1) ?? null
  }

  *getChildren(key: Key) {
    let child = this.getItem(this.getItem(key)?.firstChildKey ?? '')
    while (child) {
      yield child
      child = child.nextKey == null ? null : this.getItem(child.nextKey)
    }
  }
}
