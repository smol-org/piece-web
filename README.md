<h1>
  <img src="docs/logo-dark.svg" width="48" align="center" />
  piece-web
</h1>

A component library for React web apps built on [React Aria](https://react-spectrum.adobe.com/react-aria/) and Tailwind CSS v4.

![The playground, showing the Button page](docs/playground.png)

React Aria handles keyboard navigation, focus and screen reader support. The library is under active development and breaking changes are expected.

## Try the playground

The playground shows every component with live props, the code for what you see, and its props.

```sh
git clone https://github.com/smol-org/piece-web
cd piece-web
pnpm install
pnpm dev
```

It runs on `localhost:4400` and reads straight from `src`, so a change shows up right away.

## Add it to an app

piece-web isn't on npm. Check it out next to your app, build it and link it:

```sh
git clone https://github.com/smol-org/piece-web ../piece-web
(cd ../piece-web && pnpm install && pnpm build)
pnpm add link:../piece-web
```

Your app needs React 19. A linked package finds its imports in its own `node_modules`, so tell Vite to use one React, or you'll get an "Invalid hook call" error:

```ts
// vite.config.ts
export default defineConfig({
  resolve: { dedupe: ['react', 'react-dom'] },
})
```

A page with a button that shows a toast:

```tsx
import { createRoot } from 'react-dom/client'
import { addToast, Button, ToastProvider } from 'piece-web'
import './styles.css'

function Hello() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background text-foreground">
      <Button color="primary" onPress={() => addToast({ title: 'Hello from piece-web' })}>
        Say hello
      </Button>
      <ToastProvider />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Hello />)
```

Setup:

- If your app runs Tailwind v4, import `piece-web/tailwind.css` right after Tailwind in your stylesheet. Your Tailwind then generates the component classes next to your own, and token classes like `bg-content1` and `text-primary` work in your markup.

  ```css
  @import 'tailwindcss';
  @import 'piece-web/tailwind.css';
  ```

- If it doesn't, import the prebuilt `piece-web/styles.css` once in your entry file instead. It includes Tailwind's preflight.
- Set the page's background, text color and font yourself. Neither stylesheet touches them.
- Render `ToastProvider` once if you use toasts.
- If your app has a router, wrap it in the `RouterProvider` exported from piece-web, not the one from your own React Aria. Links in `Link`, `SidebarItem` and a `Button` with an `href` then navigate without reloading the page.

After changing piece-web, run `pnpm build` in it again. The app picks it up on its next reload.

## How components work

Props follow React Aria's names, and they mean the same thing on every component.

- State can live in your app or in the component. Pass `value` and `onChange` to hold it yourself, or `defaultValue` to leave it to the component. Checkboxes and switches have `isSelected` and `defaultSelected`, overlays have `isOpen` and `onOpenChange`.
- Buttons and rows take `onPress`, not `onClick`. It fires the same for a mouse, touch and the keyboard.
- Icon-only controls need an `aria-label`. The types require it, so you can't leave it out.
- An `icon` prop takes one of the built-in icons, which gets the size that fits there, or any node.
- Every component takes `className`, merged last, so your classes win.

```tsx
const [name, setName] = useState('')
const [isOn, setIsOn] = useState(true)

<Input label="Name" placeholder="Ada Lovelace" value={name} onChange={setName} />
<Switch isSelected={isOn} onChange={setIsOn}>Wi-Fi</Switch>
<Button isIconOnly aria-label="Settings">
  <Icon icon={SettingsIcon} />
</Button>
```

## Theme

The theme is light until an element has the `dark` class. Put it on `<html>` for the whole page:

```ts
document.documentElement.classList.toggle('dark', isDark)
```

Colors are CSS variables. To use your own accent, set it for both themes after the piece-web import:

```css
:root {
  --color-primary: hsl(160 84% 26%);
}

.dark {
  --color-primary: hsl(160 70% 50%);
}
```

`--color-primary-foreground` is the text on top of it, white in light and near black in dark, so pick shades that stay readable with those or set it too.

Colors and radii come from [piece-tokens](https://github.com/smol-org/piece-tokens). `piece-web/tokens.css` has only those, for a page that wants the variables without the components.

## Components

- **Inputs:** Button, Calendar, Checkbox, ColorPicker, Combobox, DatePicker, Dropzone, Field, Input, NumberInput, RadioGroup, RangeCalendar, Segmented, Select, Slider, Switch, Textarea, ToggleGroup
- **Display:** Avatar, AvatarGroup, Badge, Card, Chip, CircularProgress, Divider, EmptyState, Icon, Kbd, Link, Progress, Reveal, RevealText, Skeleton, Snippet, Spinner, SplitPane
- **Navigation:** Accordion, Breadcrumbs, Pagination, Sidebar, Steps, Tabs
- **Overlays and feedback:** Alert, CommandPalette, ConfirmModal, ContextMenu, Drawer, Dropdown, Modal, Popover, Toast, Tooltip
- **Data:** BarChart, BarList, Console, LineChart, ListRow, Sparkline, StatCard, Table, Tree

The playground describes when to use each one, and what to use instead when it doesn't fit. Prop types are exported next to each component, like `ButtonProps`.

## Custom components

A component of your own can use the same colors through token classes like `bg-content2`, `border-border` and `text-foreground/60`. For a form control, `Field` draws the label, description, error and counter that the built-in ones have, and hands you the ids that tie them to your control:

```tsx
<Field label="Volume" description="For alerts only" errorMessage={error}>
  {(controlProps) => <VolumeKnob {...controlProps} />}
</Field>
```

## Icons

Every built-in icon is its own export, like `SearchIcon`, and unused ones are left out of your bundle.

```tsx
<Icon icon={SearchIcon} />
<Icon icon={SearchIcon} size={20} variant="solid" aria-label="Search" />
```

They take the text color, and are hidden from screen readers unless you give them an `aria-label`. The icons come from the free [HugeIcons](https://hugeicons.com) set (MIT, see `src/icons/free/LICENSE.md`), which has one style, so `variant` changes nothing with them. The maintainers build with the HugeIcons Pro stroke, solid and duotone sets, but those can't be redistributed.

## Contributing

```sh
pnpm dev         # the playground
pnpm typecheck
pnpm build       # the library, into dist/
```

CI runs the last two and builds the playground, all with the free icons. For the maintainers, `PIECE_ICONS=free` does the same locally.

A few things that aren't obvious from the code:

- `src/styles/tokens` is generated. Change `tokens.json` in [piece-tokens](https://github.com/smol-org/piece-tokens) instead.
- `src/icons` is generated too, from the maintainers' private icon set. Open an issue for a missing icon.
- Animation timings and curves live in `src/styles/motion.ts` and `src/styles/theme.css`. The box around every form control is in `src/styles/field.ts`.
- Hover feedback changes color only, never size.

## License

MIT, see `LICENSE`. The icons in `src/icons/free` are HugeIcons' free set, also MIT.
