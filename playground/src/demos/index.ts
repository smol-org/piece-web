import { EditIcon, GridIcon, LayersIcon, ListIcon, WindowMaximizeIcon } from '@/icons'
import type { IconData } from '@/components/icon'
import type { Demo } from '../lib/demo'
import { buttonDemo } from './button'
import { checkboxDemo } from './checkbox'
import { inputDemo } from './input'
import { textareaDemo } from './textarea'
import { fieldDemo } from './field'
import { numberInputDemo } from './number-input'
import { switchDemo } from './switch'
import { radioDemo } from './radio'
import { segmentedDemo } from './segmented'
import { toggleGroupDemo } from './toggle-group'
import { sliderDemo } from './slider'
import { colorPickerDemo } from './color-picker'
import { selectDemo } from './select'
import { comboboxDemo } from './combobox'
import { calendarDemo } from './calendar'
import { rangeCalendarDemo } from './range-calendar'
import { datePickerDemo } from './date-picker'
import { dropzoneDemo } from './dropzone'
import { avatarDemo } from './avatar'
import { avatarGroupDemo } from './avatar-group'
import { cardDemo } from './card'
import { badgeDemo } from './badge'
import { chipDemo } from './chip'
import { dividerDemo } from './divider'
import { splitPaneDemo } from './split-pane'
import { progressDemo } from './progress'
import { spinnerDemo } from './spinner'
import { iconDemo } from './icon'
import { skeletonDemo } from './skeleton'
import { revealDemo } from './reveal'
import { kbdDemo } from './kbd'
import { linkDemo } from './link'
import { listRowDemo } from './list-row'
import { emptyStateDemo } from './empty-state'
import { snippetDemo } from './snippet'
import { accordionDemo } from './accordion'
import { tabsDemo } from './tabs'
import { breadcrumbsDemo } from './breadcrumbs'
import { paginationDemo } from './pagination'
import { stepsDemo } from './steps'
import { sidebarDemo } from './sidebar'
import { modalDemo } from './modal'
import { confirmModalDemo } from './confirm-modal'
import { popoverDemo } from './popover'
import { tooltipDemo } from './tooltip'
import { contextMenuDemo } from './context-menu'
import { dropdownDemo } from './dropdown'
import { commandPaletteDemo } from './command-palette'
import { drawerDemo } from './drawer'
import { toastDemo } from './toast'
import { alertDemo } from './alert'
import { tableDemo } from './table'
import { statCardDemo } from './stat-card'
import { sparklineDemo } from './sparkline'
import { lineChartDemo } from './line-chart'
import { barChartDemo } from './bar-chart'
import { barListDemo } from './bar-list'
import { treeDemo } from './tree'
import { consoleDemo } from './console'

export interface DemoEntry {
  name: string
  slug: string
  group: string
  icon: IconData
  demo: Demo
}

export interface DemoGroup {
  label: string
  icon: IconData
  entries: DemoEntry[]
}

const toSlug = (name: string) => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()

function group(label: string, icon: IconData, demos: [string, Demo][]): DemoGroup {
  return { label, icon, entries: demos.map(([name, demo]) => ({ name, slug: toSlug(name), group: label, icon, demo })) }
}

export const demoGroups: DemoGroup[] = [
  group('Inputs & Forms', EditIcon, [
    ['Button', buttonDemo],
    ['Checkbox', checkboxDemo],
    ['Input', inputDemo],
    ['Textarea', textareaDemo],
    ['NumberInput', numberInputDemo],
    ['Switch', switchDemo],
    ['Radio', radioDemo],
    ['Segmented', segmentedDemo],
    ['ToggleGroup', toggleGroupDemo],
    ['Slider', sliderDemo],
    ['ColorPicker', colorPickerDemo],
    ['Select', selectDemo],
    ['Combobox', comboboxDemo],
    ['Calendar', calendarDemo],
    ['RangeCalendar', rangeCalendarDemo],
    ['DatePicker', datePickerDemo],
    ['Dropzone', dropzoneDemo],
    ['Field', fieldDemo],
  ]),
  group('Display', LayersIcon, [
    ['Avatar', avatarDemo],
    ['AvatarGroup', avatarGroupDemo],
    ['Card', cardDemo],
    ['Badge', badgeDemo],
    ['Chip', chipDemo],
    ['Divider', dividerDemo],
    ['SplitPane', splitPaneDemo],
    ['Progress', progressDemo],
    ['Spinner', spinnerDemo],
    ['Skeleton', skeletonDemo],
    ['Reveal', revealDemo],
    ['Link', linkDemo],
    ['Icon', iconDemo],
    ['Kbd', kbdDemo],
    ['EmptyState', emptyStateDemo],
    ['Snippet', snippetDemo],
  ]),
  group('Navigation', ListIcon, [
    ['Accordion', accordionDemo],
    ['Tabs', tabsDemo],
    ['Breadcrumbs', breadcrumbsDemo],
    ['Pagination', paginationDemo],
    ['Steps', stepsDemo],
    ['Sidebar', sidebarDemo],
  ]),
  group('Overlays & Feedback', WindowMaximizeIcon, [
    ['Modal', modalDemo],
    ['ConfirmModal', confirmModalDemo],
    ['Popover', popoverDemo],
    ['Tooltip', tooltipDemo],
    ['Dropdown', dropdownDemo],
    ['ContextMenu', contextMenuDemo],
    ['CommandPalette', commandPaletteDemo],
    ['Drawer', drawerDemo],
    ['Toast', toastDemo],
    ['Alert', alertDemo],
  ]),
  group('Data', GridIcon, [
    ['Table', tableDemo],
    ['StatCard', statCardDemo],
    ['Sparkline', sparklineDemo],
    ['LineChart', lineChartDemo],
    ['BarChart', barChartDemo],
    ['BarList', barListDemo],
    ['ListRow', listRowDemo],
    ['Tree', treeDemo],
    ['Console', consoleDemo],
  ]),
]

export const allDemos = demoGroups.flatMap((demoGroup) => demoGroup.entries)
