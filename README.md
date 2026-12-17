# Appie Design System

**English** | [한국어](./README.ko.md)

A Vue 3 component library for Appie projects. It ships buttons, form inputs, select boxes, a date picker, tables, tabs, modals, and the Dialog, Toast and Context Menu services. One plugin call registers all of them, and you set project-wide defaults (primary color, button labels, placeholders and more) when you install the plugin.

- Vue 3 plugin: `app.use(ADS)` registers every component, service and directive globally
- Primary color theming with Tailwind palette names
- Project-wide default text and behavior, overridable per component or per call
- Promise-based Dialog and Toast services, available from both the Options API and the Composition API
- Automatic dark mode through `prefers-color-scheme`
- Styles are injected by the bundle itself, so you do not import a CSS file or set up Tailwind CSS

## Table of Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
  - [Primary Color](#primary-color)
  - [Default Values](#default-values)
- [Components](#components)
- [Services](#services)
- [Directives](#directives)
- [Icons and Dark Mode](#icons-and-dark-mode)
- [Development](#development)
- [License](#license)

## Requirements

- Vue `^3.4.0` (peer dependency)
- A bundler that supports ES modules (Vite, webpack, etc.). The package is distributed only as an ES module (`dist/designsystem3.es.mjs`).

## Installation

```sh
pnpm add @baw-appie/designsystem
# or
npm install @baw-appie/designsystem
```

## Quick Start

```js
import { createApp } from 'vue'
import ADS from '@baw-appie/designsystem'
import App from './App.vue'

const app = createApp(App)

app.use(ADS)
app.mount('#app')
```

After installation, every component is registered globally. You can use either kebab-case (`<ap-button>`) or PascalCase (`<ApButton>`) in templates.

```vue
<template>
  <ap-alert type="success">Saved successfully.</ap-alert>
  <ap-input v-model="name" placeholder="Name" />
  <ap-button buttonType="button" @click="save">Save</ap-button>
</template>
```

## Configuration

Pass options as the second argument of `app.use()`. You only need to specify the items you want to change.

```js
app.use(ADS, {
  theme: {
    primary: 'violet',
  },
  defaults: {
    dialog: {
      confirmText: 'OK',
      dismissText: 'Cancel',
      confirmButtonType: 'default',
      canCancel: true,
      canConfirm: true,
    },
    select: {
      placeholder: 'Choose an option',
      searchPlaceholder: 'Search',
      noSearchResultText: 'Nothing found',
    },
    input: {
      selectText: 'Choose File',
      dragText: 'Drag a file here or click to choose',
    },
    table: {
      prevText: 'Previous',
      nextText: 'Next',
    },
    datePicker: {
      placeholder: 'Pick a date',
      todayText: 'Today',
      clearText: 'Clear',
      selectTimeText: 'Pick a time',
    },
    modal: {
      dismissText: 'Close',
    },
    toast: {
      duration: 4500,
    },
  },
})
```

If you call `app.use(ADS)` without options, the original colors and default values are kept. The configuration is copied per app at install time, and there is no API to change it at runtime.

### Primary Color

Set `theme.primary` to one of the following Tailwind palette names:

`red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`

HEX values are not accepted. An unsupported name logs a console warning and falls back to the original colors.

The palette applies to:

- the default `Button`, `BigButton` and `Alert`
- the default icon color of `Modal`
- the default focus ring, check mark and file-drop highlight of `Input`
- the selection highlight of `Select`
- the selected day and footer buttons of `DatePicker`

`type="primary"` means the same as `type="default"`. In `Modal`, you can use `iconColor="primary"`.

The existing shade steps and visual treatment are kept: regular buttons use `500 → 700`, light buttons use background `200 → 300` and text `600 → 800`, and big buttons use a `500 → 400` gradient. Opacity, text colors, dark mode, loading and disabled states behave as before. The `success`, `info`, `warning`, `danger` and `dismiss` colors do not change.

If you omit `primary`, each component keeps its original blue or sky colors, and DatePicker keeps its original HEX colors. If you set `primary: 'blue'` explicitly, the blue palette is applied to every default style, so it will look different from the sky colors used when nothing is set.

The color variables are applied to the root of each component. If you mount several Vue apps on one page, their settings are not shared, and dialogs and toasts created in `<body>` use the settings of the app that opened them.

### Default Values

| Group | Key | Default |
| --- | --- | --- |
| `dialog` | `confirmText` | `'Confirm'` |
| `dialog` | `dismissText` | `'Dismiss'` |
| `dialog` | `confirmButtonType` | `'default'` |
| `dialog` | `canCancel` | `true` |
| `dialog` | `canConfirm` | `true` |
| `select` | `placeholder` | `'Select an option'` |
| `select` | `searchPlaceholder` | `'Typing to search'` |
| `select` | `noSearchResultText` | `'No results found'` |
| `input` | `selectText` | `'Select File'` |
| `input` | `dragText` | `'Drop your file here or click to select'` |
| `table` | `prevText` | `'Prev'` |
| `table` | `nextText` | `'Next'` |
| `datePicker` | `placeholder` | `'Select date'` |
| `datePicker` | `todayText` | `'Today'` |
| `datePicker` | `clearText` | `'Clear'` |
| `datePicker` | `selectTimeText` | `'Select Time'` |
| `modal` | `dismissText` | `'Dismiss'` |
| `toast` | `duration` | `4500` ms |

Values are resolved in this order: **component props or service call options → project configuration → built-in defaults**. `undefined` falls through to the next level, while an empty string, `false` and `0` are used as given. A Toast `duration` of `0` disables auto-close.

The placeholder of a Select inside a Dialog is empty by default. If you set `defaults.select.placeholder`, that text is used instead. A `placeholder` on an individual form item always takes precedence.

The DatePicker text keys and Modal's `dismissText` can also be set through props with the same names. The DatePicker month, weekday and AM/PM labels, the date formats and the time-picking behavior are unchanged.

```vue
<template>
  <ap-dialog confirmText="Delete" confirmButtonType="danger" :canCancel="true" />
  <ap-select :items="items" placeholder="Pick one" />
  <ap-input inputType="file" selectText="Attach a file" />
  <ap-date-picker todayText="Today's date" clearText="Reset" selectTimeText="Set time" />
  <ap-modal dismissText="Go back" />
</template>
```

## Components

| Component | Description |
| --- | --- |
| `ApButton` | Regular button with color, light, small and loading variants |
| `ApBigButton` | Large gradient button |
| `ApAlert` | Colored message box |
| `ApInput` | Text, textarea, radio, checkbox, file, file drop area and custom inputs |
| `ApSelect` | Select box with search, icons and keyboard navigation |
| `ApDatePicker` | Date picker with optional time selection |
| `ApTable` | Table with client-side or server-side pagination |
| `ApTabs`, `ApTabsItem` | Tab group and tab panels |
| `ApModal` | Modal window |
| `ApPopover` | Hover popover |
| `ApSkeleton` | Loading skeleton |
| `ApDialog` | Dialog used by the Dialog service (usually opened through `useDialog()`) |

The color type shared by several components accepts `default`, `primary`, `success`, `info`, `warning`, `danger` and `dismiss`.

### ApButton

```vue
<ap-button>Default</ap-button>
<ap-button type="danger">Delete</ap-button>
<ap-button type="success light">Light</ap-button>
<ap-button type="default small">Small</ap-button>
<ap-button buttonType="button" :isLoading="saving" @click="save">Save</ap-button>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | Color type. Add `light` after a space for the light style (`'danger light'`). `'small'` or a `small` suffix makes a small button. |
| `buttonType` | `String` | `'submit'` | Native `type` attribute: `submit`, `button` or `reset` |
| `disabled` | `Boolean` | `false` | Disables the button |
| `isLoading` | `Boolean` | `false` | Shows a spinner and disables the button |

> `buttonType` defaults to `submit`. Inside a `<form>`, set `buttonType="button"` on buttons that must not submit the form.

The `focus()` method is available through a template ref.

### ApBigButton

```vue
<ap-big-button type="success" buttonType="button">Get Started</ap-big-button>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | Color type |
| `buttonType` | `String` | `'submit'` | `submit`, `button` or `reset` |
| `disabled` | `Boolean` | `false` | Disables the button |

### ApAlert

```vue
<ap-alert type="warning" icon="fas fa-exclamation-triangle">
  Please check your input.
</ap-alert>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` | Color type |
| `icon` | `String` | — | Icon class name (for example, Font Awesome) |

### ApInput

```vue
<ap-input v-model="email" inputType="email" placeholder="Email" icon="fas fa-envelope" />
<ap-input v-model="price" inputType="number" prefix="$" suffix="USD" />
<ap-input v-model="memo" inputType="textarea" />
<ap-input v-model="agree" inputType="checkbox" placeholder="I agree to the terms" />
<ap-input v-model="size" inputType="radio" name="size" radioValue="large" />
<ap-input v-model="file" inputType="file" accept="image/*" />
<ap-input v-model="files" inputType="filearea" multiple />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | any | `''` | Bound with `v-model` |
| `inputType` | `String` | `'text'` | Any native input type, or `textarea`, `radio`, `checkbox`, `file`, `filearea`, `custom` |
| `type` | `String` | `'default'` | Color type of the focus ring and checks |
| `placeholder` | `String` | `''` | Placeholder. With `checkbox`, used as the label. |
| `name` | `String` | `''` | `name` attribute |
| `icon` | `String` | — | Icon class name shown inside the input |
| `prefix`, `suffix` | `String` | — | Text shown before or after the input |
| `radioValue` | any | `''` | Value of a `radio` input |
| `disabled` | `Boolean` | `false` | Disables the input |
| `multiple` | `Boolean` | `false` | Allows multiple files for `file` and `filearea` |
| `accept` | `String` | — | Allowed file types for `file` and `filearea` |
| `autocomplete` | `String` | — | `autocomplete` attribute |
| `tabindex` | any | — | `tabindex` attribute |
| `selectText` | `String` | project default | Button text of `file` |
| `dragText` | `String` | project default | Guide text of `filearea` |

- `checkbox` binds a `Boolean`. You can also pass the label through the `#checkboxLabel` slot.
- `file` and `filearea` bind a `File`, or a `FileList` when `multiple` is set. A drag-and-drop on `filearea` binds only the first file.
- `custom` renders the default slot inside an input-styled box.
- Events: `update:modelValue`, `input`, `focus`, `keypress`, `change` (file selection)
- The `focus()` method is available through a template ref.

### ApSelect

```vue
<ap-select
  v-model="country"
  :items="[
    { value: 'kr', label: 'Korea', icon: '/flags/kr.svg' },
    { value: 'us', label: 'United States', icon: '/flags/us.svg' },
  ]"
  searchable
  @chosen="onChosen"
/>

<!-- Legacy object form: { value: label } -->
<ap-select v-model="fruit" :options="{ apple: 'Apple', banana: 'Banana' }" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `String`, `Number` | — | Selected value |
| `items` | `Array` | — | List of `{ value, label, icon }`. Takes precedence over `options`. |
| `options` | `Object` | — | Legacy `{ [value]: label }` list. Values become strings. |
| `placeholder` | `String` | project default | Text shown when nothing is selected |
| `searchable` | `Boolean` | `false` | Shows a search box that filters by label |
| `searchPlaceholder` | `String` | project default | Placeholder of the search box |
| `noSearchResultText` | `String` | project default | Text shown when no item matches |
| `icon` | `String` | — | Legacy `options` only: shows the image at `icon + value + '.svg'` |
| `iconReverse` | `Boolean` | `false` | Inverts the icon colors |

- Events: `update:modelValue`, `chosen` (the selected value)
- Keyboard: `Enter`, `Space` or `↓` opens the list, `↑`/`↓` moves, `Enter`/`Space` selects, `Esc` closes.
- The `reset()` method clears the selection.

### ApDatePicker

```vue
<ap-date-picker v-model="date" />
<ap-date-picker v-model="meetingAt" format="MM/DD/YYYY" enableTimePicker use24HourTime :timeStep="30" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `Date`, `String`, `Number` | `null` | Selected date. Emitted as a `Date`, or `null` when cleared. |
| `format` | `String` | `'YYYY-MM-DD'` | Display format: `YYYY-MM-DD`, `MM/DD/YYYY` or `DD/MM/YYYY` |
| `minDate`, `maxDate` | `Date`, `String` | `null` | Selectable range |
| `enableTimePicker` | `Boolean` | `false` | Shows the time selectors |
| `use24HourTime` | `Boolean` | `false` | Uses 24-hour time instead of AM/PM |
| `timeStep` | `Number` | `15` | Minute step |
| `disabled` | `Boolean` | `false` | Disables the picker |
| `placeholder`, `todayText`, `clearText`, `selectTimeText` | `String` | project default | Texts |

Events: `update:modelValue`, `change`

### ApTable

The table renders the `header` slot in `<thead>` and the `body` slot in `<tbody>`. The `body` slot receives the rows of the current page as `data`. The pagination buttons appear only when there is more than one page, and clicking the page indicator returns to the first page.

```vue
<ap-table :listArray="users" :pageSize="20" v-model:page="page">
  <template #header>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </template>
  <template #body="{ data }">
    <tr v-for="user in data" :key="user.id">
      <td>{{ user.name }}</td>
      <td>{{ user.email }}</td>
    </tr>
  </template>
</ap-table>
```

For server-side pagination, pass the total count to `listLength` and the rows of the current page to `paginatedData`, then load data whenever `page` changes.

```vue
<ap-table :listLength="total" :paginatedData="rows" :pageSize="20" v-model:page="page">
  ...
</ap-table>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `listArray` | `Array` | — | Full data for client-side pagination |
| `pageSize` | `Number` | `10` | Rows per page |
| `page` | `Number` | `0` | Current page (0-based). Use `v-model:page`. |
| `listLength` | `Number` | — | Total row count for server-side pagination |
| `paginatedData` | `Array` | — | Rows of the current page for server-side pagination |
| `condensed` | `Boolean` | `false` | Reduces row padding |
| `prevText`, `nextText` | `String` | project default | Pagination button texts |

### ApTabs / ApTabsItem

```vue
<ap-tabs @label-selected="onTabChange">
  <ap-tabs-item label="Profile" value="profile" active>Profile content</ap-tabs-item>
  <ap-tabs-item label="Settings" value="settings">Settings content</ap-tabs-item>
  <ap-tabs-item label="Admin" value="admin" :hidden="!isAdmin">Admin content</ap-tabs-item>
</ap-tabs>
```

`ApTabs`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `Boolean` | `false` | Prevents switching tabs |
| `prerender` | `Boolean` | `false` | Renders the content of every tab on the first render |

- Event: `label-selected` (`{ label, value }`), emitted when the selected tab changes (not on the initial selection)
- The `select({ label, value })` method switches tabs from code.

`ApTabsItem`

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `String`, `Number` | Tab title |
| `value` | `String`, `Number` | Tab identifier |
| `active` | `Boolean` | Selected initially. Without it, the first tab is selected. |
| `hidden` | `Boolean` | Hides the tab title |
| `icon` | `Object` | Icon component shown next to the title |

### ApModal

Control visibility with `v-if`. When `autoClose` is on, clicking any button in the footer emits `close`.

```vue
<ap-modal v-if="open" iconColor="danger" @close="open = false">
  <template #icon><i class="fas fa-trash" /></template>
  <template #header>Delete item</template>
  <template #body>This cannot be undone.</template>
  <template #footer>
    <ap-button type="dismiss">Cancel</ap-button>
    <ap-button type="danger" @click="remove">Delete</ap-button>
  </template>
</ap-modal>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `iconColor` | `String` | `'info'` | Color type of the icon area |
| `autoClose` | `Boolean` | `true` | Emits `close` when a footer button is clicked |
| `dismissText` | `String` | project default | Text of the default footer button |

- Slots: `icon`, `header`, `body`, `footer`. Without a `footer` slot, a single close button is shown.
- Event: `close`

### ApPopover

Shows `text` while the pointer is over the default slot.

```vue
<ap-popover text="Copied to clipboard">
  <ap-button buttonType="button">Copy</ap-button>
</ap-popover>
```

| Prop | Type | Description |
| --- | --- | --- |
| `text` | `String` (required) | Popover content |

> `text` is rendered as HTML without sanitizing. Pass only trusted strings, never user input.

### ApSkeleton

```vue
<ap-skeleton :width="200" :height="20" />
<ap-skeleton type="circle" :size="48" animation="fade" />
<ap-skeleton width="100%" height="1rem" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `String` | `'square'` | `square` or `circle` |
| `width`, `height` | `Number`, `String` | `100`, `15` | Numbers are pixels, strings are used as CSS values |
| `size` | `Number`, `String` | — | Sets width and height together |
| `animation` | `String` | `'wave'` | `wave` or `fade` |

## Services

The Options API `$dialog` and `$toast` and the Composition API `useDialog()` and `useToast()` share the same project defaults. Call `useDialog()` and `useToast()` inside a component's `setup()`. Service calls never modify the option objects you pass in.

### Dialog

```js
import { useDialog } from '@baw-appie/designsystem'

const dialog = useDialog()

// Message only: shows a single confirm button
await dialog.alert('Saved.')

// Confirmation
const result = await dialog.alert({
  title: 'Delete item',
  message: 'Are you sure you want to delete this item?',
  confirmText: 'Delete',
  confirmButtonType: 'danger',
  canCancel: true,
})
if (result) {
  // confirmed
}

// Input form
const data = await dialog.form({
  title: 'New member',
  forms: [
    { id: 'name', label: 'Name', placeholder: 'Jane Doe' },
    { id: 'email', label: 'Email', inputType: 'email' },
    { id: 'role', label: 'Role', inputType: 'select', items: [
      { value: 'admin', label: 'Admin' },
      { value: 'member', label: 'Member' },
    ] },
    { id: 'notify', label: 'Send an invitation email', inputType: 'checkbox', value: true },
  ],
})
// data: { name, email, role, notify }, or null when canceled
```

`dialog.form()` and `dialog.alert()` work the same way. Both return a Promise that resolves with the form data on confirm and with `null` on cancel. When called with a string, such as `dialog.alert('message')`, the cancel button is hidden regardless of the project's `canCancel` setting.

| Option | Description |
| --- | --- |
| `title` | Title |
| `message` | Body. HTML is allowed and sanitized against XSS. |
| `forms` | List of input fields (see below) |
| `confirmText`, `dismissText` | Button texts |
| `confirmButtonType` | Color type of the confirm button |
| `canCancel`, `canConfirm` | Whether to show the cancel and confirm buttons |
| `onConfirm`, `onCancel` | Callbacks run on confirm or cancel |

A `forms` item takes `id` (key in the result), `label`, `inputType` (`text` by default, `select`, `checkbox` or any `ApInput` type), `type` (color type), `placeholder`, `value` (initial value), and `items` or `options` for a select.

### Toast

```js
import { useToast } from '@baw-appie/designsystem'

const toast = useToast()

toast.show('Saved.')
toast.success('Upload complete.')
toast.warning('Your storage is almost full.')
toast.danger('Something went wrong.')
toast.show({ text: 'Synced.', type: 'info', duration: 2000 })

// Action button, kept open until closed
const instance = await toast.show({
  text: 'Item deleted.',
  action: 'Undo',
  handler: () => restore(),
  duration: 0,
})
instance.close()

toast.closeAll()
```

| Option | Description |
| --- | --- |
| `text` | Message |
| `type` | `success`, `info`, `warning` or `danger`. Shows a matching icon. |
| `action` | Text of the action button |
| `handler` | Function called when the action button is clicked |
| `duration` | Time before auto-close in ms. `0` keeps the toast open. |

Each call returns a Promise that resolves with the toast instance, which has a `close()` method. `closeAll()` closes every open toast.

### Options API

```js
export default {
  methods: {
    async remove() {
      const ok = await this.$dialog.alert({ title: 'Delete item', message: 'Are you sure?' })
      if (ok) this.$toast.success('Deleted.')
    },
  },
}
```

## Directives

### v-ap-context-menu

Shows a custom menu on right-click.

```vue
<div v-ap-context-menu="[
  { label: 'Edit', icon: 'fas fa-pen', handler: edit },
  { label: 'Delete', icon: 'fas fa-trash', handler: remove },
]">
  Right-click here
</div>
```

Each item takes `label`, `icon` (icon class name, optional) and `handler`. The menu closes after a click or a click outside it, and it flips its position when it would overflow the viewport.

### v-click-outside

Calls a function when a click happens outside the element.

```vue
<div v-click-outside="closeMenu">...</div>
```

## Icons and Dark Mode

- The `icon` props of `ApAlert`, `ApInput` and the context menu take icon class names, as used by Font Awesome (`fas fa-check`). The icon font is not bundled, so load it in your project if you use these props.
- Components follow the system color scheme (`prefers-color-scheme`) and switch to dark styles automatically.

## Development

```sh
pnpm install
pnpm serve   # Start the preview site (Vite dev server)
pnpm build   # Build the library into dist/
```

`pnpm serve` runs a preview site where you can try every component, service and configuration option. `pnpm build` produces `dist/designsystem3.es.mjs`, with styles injected into the bundle.

## License

[MIT](./LICENSE)
