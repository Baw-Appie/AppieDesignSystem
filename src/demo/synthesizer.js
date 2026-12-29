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

export function generateCodeSnippet(entry, propValues, activeModifiers, slotValues, slotEnabled, lang = 'html') {
  const resolved = composeResolvedProps(entry, propValues, activeModifiers)

  if (entry.category === 'service' && entry.companionService) {
    const svc = entry.companionService
    const composable = svc.composableName || 'useService'
    const firstMethod = svc.methods[0]?.name || 'show'
    const payload = { ...resolved }
    delete payload.modelValue
    return `import { ${composable} } from '@baw-appie/designsystem'\n\nconst service = ${composable}()\n\nawait service.${firstMethod}(${JSON.stringify(payload, null, 2)})`
  }

  if (entry.category === 'directive' && entry.companionService) {
    const dir = entry.companionService.directiveName || 'ap-context-menu'
    const menus = propValues.menus || []
    return `<template>\n  <ap-button v-${dir}="menus">\n    Right-click Menu Test\n  </ap-button>\n</template>\n\n<script setup>\nconst menus = ${JSON.stringify(menus, null, 2)}\n</script>`
  }

  const tag = entry.kebabName
  const isModal = entry.id === 'ap-modal'
  const isPug = lang === 'pug'
  const attrParts = isModal ? ['v-if="open"', '@close="open = false"'] : []

  // Add v-model if component supports it
  for (const vm of entry.vModels) {
    attrParts.push(`${vm.directive}="${vm.prop === 'modelValue' ? 'value' : vm.prop}"`)
  }

  for (const [key, val] of Object.entries(resolved)) {
    if (entry.vModels.some(vm => vm.prop === key)) continue
    const propMeta = entry.props.find(p => p.name === key)
    if (propMeta && val === propMeta.defaultValue && !propMeta.required) continue

    if (typeof val === 'boolean') {
      attrParts.push(val ? key : `:${key}="false"`)
    } else if (typeof val === 'number') {
      attrParts.push(`:${key}="${val}"`)
    } else if (typeof val === 'object' && val !== null) {
      attrParts.push(`:${key}="${key}Data"`)
    } else if (typeof val === 'string') {
      if (isModal && isPug) {
        attrParts.push(`${key}=${JSON.stringify(val)}`)
      } else {
        attrParts.push(`${key}="${isModal ? escapeModalTemplateText(val) : val}"`)
      }
    }
  }

  const activeSlots = entry.slots.filter(s => slotEnabled[s.name])
  const attrString = attrParts.length ? (isPug ? `(${attrParts.join(' ')})` : ` ${attrParts.join(' ')}`) : ''

  if (isModal) {
    return generateModalSnippet(attrString, activeSlots, slotValues, resolved, isPug)
  }

  if (isPug) {
    if (entry.id === 'ap-tabs') {
      return `ap-tabs${attrString}\n  ap-tabs-item(label="Overview" value="overview")\n    p Overview content\n  ap-tabs-item(label="Settings" value="settings")\n    p Settings content`
    }
    if (activeSlots.length === 0) {
      return `${tag}${attrString}`
    }
    if (activeSlots.length === 1 && activeSlots[0].name === 'default') {
      return `${tag}${attrString} ${slotValues.default || ''}`
    }
    const slotLines = activeSlots.map(s => {
      if (s.name === 'default') return `  | ${slotValues.default || ''}`
      return `  template(#${s.name})\n    | ${slotValues[s.name] || ''}`
    })
    return `${tag}${attrString}\n${slotLines.join('\n')}`
  }

  // HTML format
  if (entry.id === 'ap-tabs') {
    return `<ap-tabs${attrString}>\n  <ap-tabs-item label="Overview" value="overview">\n    <p>Overview content</p>\n  </ap-tabs-item>\n  <ap-tabs-item label="Settings" value="settings">\n    <p>Settings content</p>\n  </ap-tabs-item>\n</ap-tabs>`
  }
  if (activeSlots.length === 0) {
    return `<${tag}${attrString} />`
  }
  if (activeSlots.length === 1 && activeSlots[0].name === 'default') {
    return `<${tag}${attrString}>${slotValues.default || ''}</${tag}>`
  }
  const htmlSlots = activeSlots.map(s => {
    if (s.name === 'default') return `  ${slotValues.default || ''}`
    return `  <template #${s.name}>\n    ${slotValues[s.name] || ''}\n  </template>`
  })
  return `<${tag}${attrString}>\n${htmlSlots.join('\n')}\n</${tag}>`
}

function escapeModalTemplateText(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('{', '&#123;')
    .replace(/\r\n?|\n/g, '&#10;')
}

function generateModalSnippet(attributes, activeSlots, slotValues, resolved, isPug) {
  const manualClose = resolved.autoClose === false
  const slotNames = activeSlots.map(slot => slot.name)
  const hasCustomFooter = slotNames.includes('footer')
  if (manualClose && !hasCustomFooter) slotNames.push('footer')

  const slotMarkup = slotNames.map(name => {
    const value = slotValues[name] || ''
    const text = escapeModalTemplateText(value)
    let content = isPug ? `| ${text}` : text
    if (name === 'icon') {
      const icon = value || 'fas fa-bolt'
      content = isPug
        ? `i(class=${JSON.stringify(icon)})`
        : `<i class="${escapeModalTemplateText(icon)}" />`
    } else if (name === 'footer') {
      const label = hasCustomFooter ? value || 'Custom Close' : resolved.dismissText || 'Close'
      const escapedLabel = escapeModalTemplateText(label)
      const close = manualClose ? ' @click="open = false"' : ''
      content = isPug
        ? `ap-button(type="dismiss" buttonType="button"${close})\n          | ${escapedLabel}`
        : `<ap-button type="dismiss" buttonType="button"${close}>${escapedLabel}</ap-button>`
    }

    return isPug
      ? `      template(#${name}="")\n        ${content}`
      : `      <template #${name}>\n        ${content}\n      </template>`
  })

  const htmlModal = slotMarkup.length
    ? [`    <ap-modal${attributes}>`, ...slotMarkup, '    </ap-modal>']
    : [`    <ap-modal${attributes} />`]
  const template = isPug
    ? [
        '<template lang="pug">',
        '  button(type="button" @click="open = true") Open modal',
        '  transition(name="modal" appear)',
        `    ap-modal${attributes}`,
        ...slotMarkup,
        '</template>',
      ]
    : [
        '<template>',
        '  <button type="button" @click="open = true">Open modal</button>',
        '  <Transition name="modal" appear>',
        ...htmlModal,
        '  </Transition>',
        '</template>',
      ]

  return [
    ...template,
    '',
    '<script setup>',
    "import { ref } from 'vue'",
    '',
    'const open = ref(false)',
    '</script>',
  ].join('\n')
}
