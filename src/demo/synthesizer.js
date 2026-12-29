// Dynamic state synthesizer, variant matrix builder, and live code generator
// Works from the metadata produced by `discoverDesignSystem()` without hardcoding per-component views.

export function synthesizeInitialState(entry, activeDefaults = {}) {
  const propValues = {}
  const activeModifiers = {}
  const jsonTextMap = {}

  for (const prop of entry.props) {
    if (prop.supportsModifiers) {
      activeModifiers[prop.name] = []
    }

    // If bound to global ADS_CONFIG defaults, leave undefined initially so global config applies live,
    // or show placeholder from activeDefaults
    if (prop.configBinding) {
      propValues[prop.name] = undefined
      continue
    }

    if (prop.name === 'modelValue') {
      if (entry.id === 'ap-date-picker') {
        propValues[prop.name] = new Date(2026, 9, 23, 14, 30)
      } else if (entry.id === 'ap-select') {
        propValues[prop.name] = 'pro'
      } else if (entry.id === 'ap-input') {
        propValues[prop.name] = 'Appie Design System'
      } else {
        propValues[prop.name] = ''
      }
      continue
    }

    if (prop.controlKind === 'json') {
      const sample = synthesizeSampleStructuredValue(entry, prop)
      propValues[prop.name] = sample
      if (sample !== undefined) {
        jsonTextMap[prop.name] = JSON.stringify(sample, null, 2)
      }
      continue
    }

    if (prop.required && (prop.defaultValue === undefined || prop.defaultValue === '')) {
      if (prop.types.includes('String')) {
        propValues[prop.name] = `${entry.displayName} sample ${prop.name}`
      } else if (prop.types.includes('Number')) {
        propValues[prop.name] = 1
      } else {
        propValues[prop.name] = prop.defaultValue
      }
      continue
    }

    // Sensible initial values for optional props that are primary to a component's visual demo
    if (entry.id === 'ap-toast' && prop.name === 'text') {
      propValues[prop.name] = 'Your changes have been saved successfully.'
    } else if (entry.id === 'ap-toast' && prop.name === 'type') {
      propValues[prop.name] = 'success'
    } else if (entry.id === 'ap-toast' && prop.name === 'action') {
      propValues[prop.name] = 'Undo'
    } else if (entry.id === 'ap-dialog' && prop.name === 'title') {
      propValues[prop.name] = 'Update Project Settings'
    } else if (entry.id === 'ap-dialog' && prop.name === 'message') {
      propValues[prop.name] = 'Fill out the form below and press the confirm button to test the result.'
    } else if (entry.id === 'ap-input' && prop.name === 'placeholder') {
      propValues[prop.name] = 'Enter text...'
    } else if (entry.id === 'ap-input' && prop.name === 'radioValue') {
      propValues[prop.name] = 'option_a'
    } else if (entry.id === 'ap-tabs-item' && prop.name === 'label') {
      propValues[prop.name] = 'Overview'
    } else if (entry.id === 'ap-tabs-item' && prop.name === 'value') {
      propValues[prop.name] = 'overview'
    } else {
      propValues[prop.name] = prop.defaultValue
    }
  }

  // Synthesize slot contents dynamically from discovered slots
  const slotValues = {}
  const slotEnabled = {}
  for (const slot of entry.slots) {
    slotEnabled[slot.name] = true
    if (slot.name === 'default') {
      slotValues.default =
        entry.id === 'ap-alert'
          ? 'System notice: all component options are reflected in real time.'
          : entry.id === 'ap-popover'
            ? 'Hover over me'
            : `${entry.displayName} Action`
    } else if (slot.name === 'header') {
      slotValues.header = `${entry.displayName} Header Title`
    } else if (slot.name === 'body') {
      slotValues.body =
        'This is dynamically extracted #body slot content. You can edit it freely in the options panel on the right.'
    } else if (slot.name === 'footer') {
      slotValues.footer = ''
      slotEnabled.footer = false // Use component's default footer unless user enables custom footer
    } else if (slot.name === 'icon') {
      slotValues.icon = 'fas fa-bolt'
      slotEnabled.icon = true
    } else if (slot.name === 'checkboxLabel') {
      slotValues.checkboxLabel = 'Custom checkbox label slot (#checkboxLabel)'
      slotEnabled.checkboxLabel = false
    } else {
      slotValues[slot.name] = `${slot.name} slot content`
    }
  }

  return {
    propValues,
    activeModifiers,
    jsonTextMap,
    slotValues,
    slotEnabled,
  }
}

function synthesizeSampleStructuredValue(entry, prop) {
  if (entry.id === 'ap-select' && prop.name === 'items') {
    return [
      { value: 'starter', label: 'Starter Workspace (Free)' },
      { value: 'pro', label: 'Pro Design System (Recommended)' },
      { value: 'enterprise', label: 'Enterprise Cloud (Unlimited)' },
      { value: 'custom', label: 'Custom Dedicated Cluster' },
    ]
  }

  if (prop.name === 'listArray') {
    return [
      { id: 'ADS-101', name: 'Appie Kim', role: 'Design Lead', status: 'Active' },
      { id: 'ADS-102', name: 'Sungmin Park', role: 'Frontend Eng', status: 'Active' },
      { id: 'ADS-103', name: 'Seoyeon Lee', role: 'Product Designer', status: 'Review' },
      { id: 'ADS-104', name: 'Jihun Choi', role: 'Core Maintainer', status: 'Active' },
      { id: 'ADS-105', name: 'Haneul Jung', role: 'QA Engineer', status: 'Pending' },
      { id: 'ADS-106', name: 'Doyun Kang', role: 'DX Specialist', status: 'Active' },
    ]
  }

  // Use discovered `itemSchema` fields for Array props (like `forms` in ApDialog or `menus` in ApContextMenu)
  if (prop.itemSchema.includes('inputType') && prop.itemSchema.includes('id')) {
    return [
      {
        id: 'projectName',
        label: 'Project Name',
        placeholder: 'e.g. Appie Next',
        type: 'default',
        inputType: 'text',
        value: 'Appie Design System',
      },
      {
        id: 'plan',
        label: 'Select a Plan',
        inputType: 'select',
        value: 'pro',
        options: { starter: 'Starter', pro: 'Pro', enterprise: 'Enterprise' },
      },
      {
        id: 'notes',
        label: 'Deployment Notes',
        placeholder: 'Enter a note to include',
        inputType: 'textarea',
        value: '',
      },
      {
        id: 'agreeTerms',
        label: 'I agree to the deployment policy and guidelines',
        inputType: 'checkbox',
        type: 'success',
        value: true,
      },
    ]
  }

  if (prop.itemSchema.includes('label') && prop.itemSchema.includes('handler')) {
    return [
      { icon: 'fas fa-copy', label: 'Copy Component Code' },
      { icon: 'fas fa-magic', label: 'Reset to Default Options' },
      { icon: 'fas fa-palette', label: 'Switch Theme Palette' },
      { icon: 'fas fa-trash', label: 'Clear Cache' },
    ]
  }

  return undefined
}

export function composeResolvedProps(entry, propValues, activeModifiers) {
  const resolved = {}
  for (const prop of entry.props) {
    if (['el', 'formDataBus', 'onCancel', 'onConfirm', 'handler'].includes(prop.name)) {
      continue
    }
    let val = propValues[prop.name]
    if (val === undefined || val === '') {
      if (prop.configBinding || val === undefined) continue
    }
    if (prop.supportsModifiers && typeof val === 'string') {
      const mods = activeModifiers[prop.name] || []
      if (mods.length > 0) {
        const base = val.split(' ')[0]
        val = [base, ...mods.filter(m => m !== base)].join(' ')
      }
    }
    resolved[prop.name] = val
  }
  return resolved
}

export function generateVariantGroups(entry) {
  const groups = []

  for (const prop of entry.props) {
    if (prop.enumOptions.length > 0) {
      const baseOptions = prop.supportsModifiers
        ? prop.enumOptions.filter(o => !prop.modifiers.includes(o))
        : prop.enumOptions

      groups.push({
        id: `enum-${prop.name}`,
        title: `${prop.name} option preview (${baseOptions.length} variants)`,
        description: `Rendered result for each value of the '${prop.name}' prop, auto-extracted from the component code. Click a card to apply it to the playground above.`,
        propName: prop.name,
        items: baseOptions.map(opt => ({
          label: `${prop.name}="${opt}"`,
          badge: opt,
          patch: { [prop.name]: opt },
          modifiers: [],
        })),
      })

      if (prop.supportsModifiers && prop.modifiers.length > 0) {
        for (const mod of prop.modifiers) {
          groups.push({
            id: `mod-${prop.name}-${mod}`,
            title: `${prop.name} + '${mod}' modifier combination`,
            description: `Combination of the '.${mod}' class modifier detected in the stylesheet and the base '${prop.name}' value.`,
            propName: prop.name,
            items: baseOptions.map(opt => ({
              label: `${prop.name}="${opt} ${mod}"`,
              badge: `${opt} ${mod}`,
              patch: { [prop.name]: opt },
              modifiers: [mod],
            })),
          })
        }
      }
    }
  }

  // Boolean state combinations
  const booleanProps = entry.props.filter(
    p => p.controlKind === 'boolean' && !['autoClose'].includes(p.name)
  )
  if (booleanProps.length > 0) {
    groups.push({
      id: 'boolean-states',
      title: `State options (Boolean Props: ${booleanProps.map(p => p.name).join(', ')})`,
      description: 'State changes when Boolean options are enabled.',
      propName: 'boolean',
      items: booleanProps.map(bProp => ({
        label: `:${bProp.name}="true"`,
        badge: bProp.name,
        patch: { [bProp.name]: true },
        modifiers: [],
      })),
    })
  }

  return groups
}

export function generateCodeSnippet(
  entry,
  propValues,
  activeModifiers,
  slotValues,
  slotEnabled,
  lang = 'html',
  toastDuration,
) {
  const resolved = composeResolvedProps(entry, propValues, activeModifiers)
  const isPug = lang === 'pug'

  if (entry.category === 'service' && entry.companionService) {
    const { composableName, methods } = entry.companionService
    const method = methods[0]?.name || 'show'
    delete resolved.modelValue
    if (entry.id === 'ap-toast' && toastDuration !== undefined) {
      resolved.duration = toastDuration
    }
    const markup = isPug
      ? ['button(type="button" @click="runExample") Run example']
      : ['<button type="button" @click="runExample">Run example</button>']
    return formatExample(markup, isPug, [
      `import { ${composableName} } from '@baw-appie/designsystem'`,
      '',
      `const service = ${composableName}()`,
      `const options = ${serializeExampleValue(resolved)}`,
      `const runExample = () => service.${method}(options)`,
    ])
  }

  if (entry.category === 'directive' && entry.companionService) {
    const directive = entry.companionService.directiveName
    const markup = isPug
      ? [`ap-button(buttonType="button" v-${directive}="menus") Right-click to open the menu`]
      : [`<ap-button buttonType="button" v-${directive}="menus">Right-click to open the menu</ap-button>`]
    const menuItems = Array.isArray(resolved.menus) ? resolved.menus : []
    return formatExample(markup, isPug, [
      `const menuItems = ${serializeExampleValue(menuItems)}`,
      'const menus = menuItems.map(item => ({',
      '  ...item,',
      '  handler: () => console.info(item.label),',
      '}))',
    ])
  }

  const isModal = entry.id === 'ap-modal'
  const attrParts = isModal ? ['v-if="open"', '@close="open = false"'] : []
  const declarations = []
  if (entry.vModels.length || isModal) {
    declarations.push("import { ref } from 'vue'", '')
  }
  if (isModal) declarations.push('const open = ref(false)')

  for (const { prop, directive } of entry.vModels) {
    const name = prop === 'modelValue' ? 'value' : prop
    attrParts.push(`${directive}="${name}"`)
    declarations.push(`const ${name} = ref(${serializeExampleValue(resolved[prop])})`)
  }

  for (const [key, value] of Object.entries(resolved)) {
    if (entry.vModels.some(model => model.prop === key)) continue
    const prop = entry.props.find(item => item.name === key)
    if (prop && value === prop.defaultValue && !prop.required) continue

    if (typeof value === 'string') {
      attrParts.push(isPug
        ? `${key}=${serializeExampleValue(value)}`
        : `${key}="${escapeTemplateText(value)}"`)
    } else if (value === null || typeof value === 'number' || typeof value === 'boolean') {
      attrParts.push(`:${key}="${value}"`)
    } else if (typeof value === 'object') {
      const name = `${key}Data`
      attrParts.push(`:${key}="${name}"`)
      declarations.push(`const ${name} = ${serializeExampleValue(value)}`)
    }
  }

  const slotNames = entry.slots.filter(slot => slotEnabled[slot.name]).map(slot => slot.name)
  const attributes = attrParts.length
    ? isPug ? `(${attrParts.join(' ')})` : ` ${attrParts.join(' ')}`
    : ''

  if (isModal) {
    return generateModalSnippet(attributes, slotNames, slotValues, resolved, isPug, declarations)
  }

  let children
  if (entry.id === 'ap-tabs') {
    children = isPug
      ? [
          'ap-tabs-item(label="Overview" value="overview")',
          '  p Overview content',
          'ap-tabs-item(label="Settings" value="settings")',
          '  p Settings content',
        ]
      : [
          '<ap-tabs-item label="Overview" value="overview">',
          '  <p>Overview content</p>',
          '</ap-tabs-item>',
          '<ap-tabs-item label="Settings" value="settings">',
          '  <p>Settings content</p>',
          '</ap-tabs-item>',
        ]
  } else if (entry.id === 'ap-table' && slotNames.length) {
    const firstRow = (resolved.paginatedData ?? resolved.listArray)?.[0]
    const columns = firstRow && typeof firstRow === 'object' ? Object.keys(firstRow) : ['id', 'name', 'role']
    declarations.push(`const columns = ${serializeExampleValue(columns)}`)
    children = generateTableSlots(slotNames, isPug)
  } else {
    children = slotNames.flatMap(name => {
      const text = escapeTemplateText(slotValues[name] ?? '')
      return name === 'default'
        ? [isPug ? `| ${text}` : text]
        : componentMarkup('template', isPug ? `(#${name}="")` : ` #${name}`, [isPug ? `| ${text}` : text], isPug)
    })
  }

  const markup = componentMarkup(entry.kebabName, attributes, children, isPug)
  const template = entry.parentComponent
    ? componentMarkup(entry.parentComponent.kebabName, '', markup, isPug)
    : markup
  return formatExample(template, isPug, declarations)
}

function serializeExampleValue(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? 'new Date(NaN)'
      : `new Date(${JSON.stringify(value.toISOString())})`
  }
  if (
    (typeof File !== 'undefined' && value instanceof File) ||
    (typeof FileList !== 'undefined' && value instanceof FileList)
  ) {
    return 'null'
  }
  return JSON.stringify(value, null, 2)?.replaceAll('<', '\\u003c') ?? 'undefined'
}

function escapeTemplateText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('{', '&#123;')
    .replaceAll('#[', '&#35;[')
    .replace(/\r\n?|\n/g, '&#10;')
}

function componentMarkup(tag, attributes, children, isPug) {
  const indented = children.map(line => `  ${line}`)
  if (isPug) return [`${tag}${attributes}`, ...indented]
  if (children.length === 0) return [`<${tag}${attributes} />`]
  return [`<${tag}${attributes}>`, ...indented, `</${tag}>`]
}

function formatExample(markup, isPug, declarations) {
  const example = [
    isPug ? '<template lang="pug">' : '<template>',
    ...markup.map(line => `  ${line}`),
    '</template>',
  ]
  if (declarations.length) {
    example.push('', '<script setup>', ...declarations, '</script>')
  }
  return example.join('\n')
}

function generateTableSlots(slotNames, isPug) {
  const markup = []
  if (slotNames.includes('header')) {
    markup.push(...(isPug
      ? [
          'template(#header="")',
          '  tr',
          '    th(v-for="column in columns" :key="column") {{ column }}',
        ]
      : [
          '<template #header>',
          '  <tr>',
          '    <th v-for="column in columns" :key="column">{{ column }}</th>',
          '  </tr>',
          '</template>',
        ]))
  }
  if (slotNames.includes('body')) {
    markup.push(...(isPug
      ? [
          'template(#body="{ data }")',
          '  tr(v-for="(row, index) in data" :key="index")',
          '    td(v-for="column in columns" :key="column") {{ row?.[column] }}',
        ]
      : [
          '<template #body="{ data }">',
          '  <tr v-for="(row, index) in data" :key="index">',
          '    <td v-for="column in columns" :key="column">{{ row?.[column] }}</td>',
          '  </tr>',
          '</template>',
        ]))
  }
  return markup
}

function generateModalSnippet(attributes, slotNames, slotValues, resolved, isPug, declarations) {
  const manualClose = resolved.autoClose === false
  const hasCustomFooter = slotNames.includes('footer')
  const shownSlots = manualClose && !hasCustomFooter ? [...slotNames, 'footer'] : slotNames

  const slotMarkup = shownSlots.flatMap(name => {
    const value = slotValues[name] || ''
    const text = escapeTemplateText(value)
    let content = [isPug ? `| ${text}` : text]
    if (name === 'icon') {
      const icon = value || 'fas fa-bolt'
      content = [isPug
        ? `i(class=${serializeExampleValue(icon)})`
        : `<i class="${escapeTemplateText(icon)}" />`]
    } else if (name === 'footer') {
      const label = hasCustomFooter ? value || 'Custom Close' : resolved.dismissText || 'Close'
      const escapedLabel = escapeTemplateText(label)
      const close = manualClose ? ' @click="open = false"' : ''
      content = isPug
        ? [`ap-button(type="dismiss" buttonType="button"${close})`, `  | ${escapedLabel}`]
        : [`<ap-button type="dismiss" buttonType="button"${close}>${escapedLabel}</ap-button>`]
    }

    return componentMarkup('template', isPug ? `(#${name}="")` : ` #${name}`, content, isPug)
  })

  const modal = componentMarkup('ap-modal', attributes, slotMarkup, isPug)
  const transition = componentMarkup('transition', isPug ? '(name="modal" appear)' : ' name="modal" appear', modal, isPug)
  const trigger = isPug
    ? 'button(type="button" @click="open = true") Open modal'
    : '<button type="button" @click="open = true">Open modal</button>'
  return formatExample([trigger, ...transition], isPug, declarations)
}
