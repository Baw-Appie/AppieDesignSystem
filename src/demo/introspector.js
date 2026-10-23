import { DEFAULTS } from '../config.js'
import { PRIMARY_PALETTE_NAMES, PRIMARY_SHADES } from '../theme.js'

const componentModules = import.meta.glob('../components/**/*.vue', { eager: true })
const componentSources = import.meta.glob('../components/**/*.vue', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const serviceModules = import.meta.glob('../components/**/*Service.js', { eager: true })
const serviceSources = import.meta.glob('../components/**/*Service.js', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function toKebabCase(str = '') {
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

export function toPascalCase(str = '') {
  return str
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

function extractSection(source, tag) {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = source.match(regex)
  return match ? match[1] : ''
}

function extractStringLiterals(arrayExpr = '') {
  const results = []
  const regex = /['"]([^'"]+)['"]/g
  let match
  while ((match = regex.exec(arrayExpr)) !== null) {
    if (!results.includes(match[1])) results.push(match[1])
  }
  return results
}

function normalizePropTypes(rawDef) {
  if (!rawDef) return []
  const typeField =
    typeof rawDef === 'function' || Array.isArray(rawDef) ? rawDef : rawDef.type
  if (!typeField) return []
  const list = Array.isArray(typeField) ? typeField : [typeField]
  return list
    .map(fn => (typeof fn === 'function' ? fn.name : String(fn)))
    .filter(Boolean)
}

function extractProjectDefaultBindings(scriptSource) {
  const bindings = {}
  const propBlockRegex =
    /(\w+)\s*:\s*\{[^{}]*?projectDefault\(\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]\s*\)[^{}]*?\}/g
  let match
  while ((match = propBlockRegex.exec(scriptSource)) !== null) {
    const [, propName, group, key] = match
    bindings[propName] = {
      group,
      key,
      path: `defaults.${group}.${key}`,
      fallbackValue: DEFAULTS?.[group]?.[key],
    }
  }
  return bindings
}

function extractTemplateSlots(templateSource) {
  const slots = []
  const seen = new Set()

  // Match Pug `slot(...)` or standalone `slot`
  const pugSlotRegex = /(?:^|\s)slot(?:\(([^)]*)\))?(?=\s|$)/gm
  let match
  while ((match = pugSlotRegex.exec(templateSource)) !== null) {
    const attrs = match[1] || ''
    const nameMatch = attrs.match(/name\s*=\s*['"]([^'"]+)['"]/)
    const name = nameMatch ? nameMatch[1] : 'default'
    const scopedBindings = []
    const bindRegex = /:([a-zA-Z0-9_-]+)\s*=\s*['"]([^'"]+)['"]/g
    let bMatch
    while ((bMatch = bindRegex.exec(attrs)) !== null) {
      scopedBindings.push({ prop: bMatch[1], expression: bMatch[2] })
    }
    if (!seen.has(name)) {
      seen.add(name)
      slots.push({ name, scopedBindings })
    }
  }

  // Match HTML `<slot ...>`
  const htmlSlotRegex = /<slot([^>]*)>/gi
  while ((match = htmlSlotRegex.exec(templateSource)) !== null) {
    const attrs = match[1] || ''
    const nameMatch = attrs.match(/name\s*=\s*['"]([^'"]+)['"]/)
    const name = nameMatch ? nameMatch[1] : 'default'
    if (!seen.has(name)) {
      seen.add(name)
      slots.push({ name, scopedBindings: [] })
    }
  }

  return slots
}

function extractEmits(comp, templateSource, scriptSource) {
  const emits = new Set(Array.isArray(comp.emits) ? comp.emits : Object.keys(comp.emits || {}))
  const combined = `${templateSource}\n${scriptSource}`
  const emitRegex = /(?:\$emit|\bemit)\(\s*['"]([^'"]+)['"]/g
  let match
  while ((match = emitRegex.exec(combined)) !== null) {
    emits.add(match[1])
  }
  return Array.from(emits)
}

function extractExposedMembers(scriptSource) {
  const match = scriptSource.match(/defineExpose\(\s*\{([\s\S]*?)\}\s*\)/)
  if (!match) return []
  return match[1]
    .split(',')
    .map(token => token.split(':')[0].trim())
    .filter(token => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(token))
}

function extractStyleModifiers(styleSource, baseEnumValues) {
  const modifiers = new Set()
  // Look for compound classes on `.button.<mod>` or `.input.<mod>` or standalone `.light` block
  const compoundRegex = /\.(?:button|input)\.([a-zA-Z0-9_-]+)/g
  let match
  while ((match = compoundRegex.exec(styleSource)) !== null) {
    const cls = match[1]
    if (
      !baseEnumValues.includes(cls) &&
      !['hasIcon', 'hasPrefix', 'hasSuffix', 'focused'].includes(cls)
    ) {
      modifiers.add(cls)
    }
  }
  if (/^\s*\.light\s*\{/m.test(styleSource)) {
    modifiers.add('light')
  }
  if (baseEnumValues.includes('small')) {
    modifiers.add('small')
  }
  return Array.from(modifiers)
}

function extractArrayItemSchema(propName, templateSource, scriptSource) {
  const vForRegex = new RegExp(
    `v-for\\s*=\\s*['"](?:\\(\\s*(\\w+)\\s*,[^)]*\\)|(\\w+))\\s+in\\s+${propName}['"]`
  )
  const forMatch = templateSource.match(vForRegex)
  const scriptForRegex = new RegExp(`for\\s*\\(\\s*(?:const|let)\\s+(\\w+)\\s+of\\s+props\\.${propName}\\s*\\)`)
  const scriptMatch = scriptSource.match(scriptForRegex)

  const itemVar = forMatch?.[1] || forMatch?.[2] || scriptMatch?.[1]
  if (!itemVar) return []

  const fields = new Set()
  const combined = `${templateSource}\n${scriptSource}`
  const propAccessRegex = new RegExp(`\\b${itemVar}\\.([a-zA-Z0-9_$]+)`, 'g')
  let match
  while ((match = propAccessRegex.exec(combined)) !== null) {
    fields.add(match[1])
  }
  return Array.from(fields)
}

function extractEnumAndModifiers(
  propName,
  rawDef,
  defaultValue,
  templateSource,
  scriptSource,
  styleSource
) {
  const enumSet = new Set()
  let supportsModifiers = false
  let modifiers = []

  // 1. From runtime validator function
  if (rawDef && typeof rawDef.validator === 'function') {
    const fnStr = rawDef.validator.toString()
    const arrayMatch = fnStr.match(/\[([\s\S]*?)\]/)
    if (arrayMatch) {
      for (const val of extractStringLiterals(arrayMatch[1])) {
        enumSet.add(val)
      }
    }
    if (fnStr.includes('.split(')) {
      supportsModifiers = true
      modifiers = extractStyleModifiers(styleSource, Array.from(enumSet))
    }
  }

  // 2. From equality comparisons in template & script: `propName == 'xyz'` or `props.propName === 'xyz'`
  const combinedCode = `${templateSource}\n${scriptSource}`
  const eqRegex = new RegExp(
    `(?:props\\.)?\\b${propName}\\b\\s*[=!]==?\\s*['"]([^'"]+)['"]`,
    'g'
  )
  let match
  while ((match = eqRegex.exec(combinedCode)) !== null) {
    if (match[1]) enumSet.add(match[1])
  }

  // If this is `inputType` and we found custom input types in template, also check style for `input[type=...]` and standard text/password
  if (propName === 'inputType' && enumSet.size > 0) {
    enumSet.add('text')
    enumSet.add('password')
    const styleInputTypeRegex = /input\[type=['"]?([a-zA-Z0-9_-]+)['"]?\]/g
    let sMatch
    while ((sMatch = styleInputTypeRegex.exec(styleSource)) !== null) {
      enumSet.add(sMatch[1])
    }
  }

  // 3. From template string prefix interpolation in script: e.g. `animation-${props.animation}`
  const prefixInterpRegex = new RegExp(
    `\`([a-zA-Z0-9_-]+-)\\$\\{props\\.${propName}\\}\``
  )
  const prefixMatch = scriptSource.match(prefixInterpRegex)
  if (prefixMatch) {
    const prefix = prefixMatch[1]
    const styleClassRegex = new RegExp(`\\.${prefix}([a-zA-Z0-9_-]+)`, 'g')
    let cMatch
    while ((cMatch = styleClassRegex.exec(styleSource)) !== null) {
      enumSet.add(cMatch[1])
    }
  }

  // 4. If default value is a non-empty string and enumSet already has other options, ensure defaultValue is included
  if (enumSet.size > 0 && typeof defaultValue === 'string' && defaultValue) {
    enumSet.add(defaultValue)
  }

  // 5. Check if template forwards `:type="propName"` to `ap-button`
  const forwardButtonTypeRegex = new RegExp(`ap-button[^\\n]*:type=['"]${propName}['"]`)
  if (enumSet.size === 0 && forwardButtonTypeRegex.test(templateSource)) {
    ;['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss'].forEach(v =>
      enumSet.add(v)
    )
  }

  return {
    enumOptions: Array.from(enumSet),
    supportsModifiers,
    modifiers,
  }
}

function introspectServiceFile(servicePath) {
  const source = serviceSources[servicePath] || ''
  const mod = serviceModules[servicePath] || {}

  const composableMatch = source.match(/export\s+const\s+(use\w+)/)
  const globalPropMatch = source.match(/globalProperties\.(\$\w+)/)
  const directiveMatch = source.match(/\.directive\(\s*['"]([^'"]+)['"]/)

  // Extract methods from `const hooks = ... => ({ ... })`
  const methods = []
  const hooksBlockMatch = source.match(/const\s+hooks\s*=[\s\S]*?\(\{\s*([\s\S]*?)\n\}\)/)
  if (hooksBlockMatch) {
    const methodRegex = /^\s*([a-zA-Z0-9_$]+)\s*\(([^)]*)\)\s*\{/gm
    let m
    while ((m = methodRegex.exec(hooksBlockMatch[1])) !== null) {
      methods.push({
        name: m[1],
        params: m[2]
          .split(',')
          .map(s => s.trim())
          .filter(Boolean),
      })
    }
  }

  // Check if service references `defaults.<group>.<key>`
  const configDefaults = []
  const configMatchRegex = /defaults\.(\w+)\.(\w+)/g
  let cMatch
  while ((cMatch = configMatchRegex.exec(source)) !== null) {
    configDefaults.push({
      group: cMatch[1],
      key: cMatch[2],
      path: `defaults.${cMatch[1]}.${cMatch[2]}`,
      fallbackValue: DEFAULTS?.[cMatch[1]]?.[cMatch[2]],
    })
  }

  return {
    filePath: servicePath.replace('../', 'src/'),
    module: mod,
    source,
    composableName: composableMatch ? composableMatch[1] : null,
    globalProperty: globalPropMatch ? globalPropMatch[1] : null,
    directiveName: directiveMatch ? directiveMatch[1] : null,
    methods,
    configDefaults,
  }
}

export function discoverDesignSystem() {
  const servicesByFolder = {}
  for (const servicePath of Object.keys(serviceSources)) {
    const folderMatch = servicePath.match(/\.\.\/components\/([^/]+)\//)
    if (folderMatch) {
      servicesByFolder[folderMatch[1]] = introspectServiceFile(servicePath)
    }
  }

  const rawEntries = []

  for (const [compPath, mod] of Object.entries(componentModules)) {
    const comp = mod.default
    if (!comp) continue
    const source = componentSources[compPath] || ''
    const templateSource = extractSection(source, 'template')
    const scriptSource = extractSection(source, 'script')
    const styleSource = extractSection(source, 'style')

    const folderMatch = compPath.match(/\.\.\/components\/([^/]+)\/([^/]+)\.vue$/)
    const fileMatch = compPath.match(/\.\.\/components\/([^/]+)\.vue$/)

    const folderName = folderMatch ? folderMatch[1] : null
    const rawName = comp.name || folderName || (fileMatch ? fileMatch[1] : 'Component')
    const displayName =
      rawName === 'ap-toast-template'
        ? 'ApToast'
        : rawName.startsWith('Ap')
          ? rawName
          : toPascalCase(rawName)
    const kebabName = toKebabCase(displayName)

    const companionService = folderName ? servicesByFolder[folderName] || null : null

    const usesPrimaryTheme = /usePrimaryTheme\s*\(/.test(scriptSource)
    const usesADSConfig = /useADSConfig\s*\(|projectDefault\s*\(/.test(scriptSource)
    const provideMatch = scriptSource.match(/provide\(\s*([A-Z0-9_]+)/)
    const injectMatch = scriptSource.match(/inject\(\s*([A-Z0-9_]+)/)

    const defaultBindings = extractProjectDefaultBindings(scriptSource)
    const slots = extractTemplateSlots(templateSource)
    const emits = extractEmits(comp, templateSource, scriptSource)
    const exposed = extractExposedMembers(scriptSource)

    // Introspect props
    const runtimeProps = comp.props || {}
    const propsList = []

    for (const [propName, rawDef] of Object.entries(runtimeProps)) {
      let types = normalizePropTypes(rawDef)
      const required = Boolean(rawDef && typeof rawDef === 'object' && rawDef.required)
      const configBinding = defaultBindings[propName] || null

      let defaultValue
      if (configBinding) {
        defaultValue = configBinding.fallbackValue
      } else if (rawDef && typeof rawDef === 'object' && 'default' in rawDef) {
        if (typeof rawDef.default === 'function' && !types.includes('Function')) {
          try {
            defaultValue = rawDef.default()
          } catch {
            defaultValue = undefined
          }
        } else {
          defaultValue = rawDef.default
        }
      }

      const itemSchema = extractArrayItemSchema(propName, templateSource, scriptSource)

      if (types.length === 0) {
        if (itemSchema.length > 0 || Array.isArray(defaultValue)) {
          types = ['Array']
        } else if (typeof defaultValue === 'boolean') {
          types = ['Boolean']
        } else if (typeof defaultValue === 'number') {
          types = ['Number']
        } else if (typeof defaultValue === 'string') {
          types = ['String']
        } else {
          types = ['Any']
        }
      }

      const { enumOptions, supportsModifiers, modifiers } = extractEnumAndModifiers(
        propName,
        rawDef,
        defaultValue,
        templateSource,
        scriptSource,
        styleSource
      )

      // Determine control kind dynamically from introspected metadata
      let controlKind = 'text'
      if (types.includes('Function')) {
        controlKind = 'function'
      } else if (enumOptions.length > 0) {
        controlKind = 'enum'
      } else if (types.length === 1 && types[0] === 'Boolean') {
        controlKind = 'boolean'
      } else if (types.includes('Number') && !types.includes('Date') && propName !== 'modelValue') {
        controlKind = 'number'
      } else if (types.includes('Date')) {
        controlKind = 'date'
      } else if (types.includes('Object') || types.includes('Array')) {
        controlKind = 'json'
      }

      propsList.push({
        name: propName,
        types,
        required,
        defaultValue,
        configBinding,
        enumOptions,
        supportsModifiers,
        modifiers,
        itemSchema,
        controlKind,
        hasValidator: Boolean(rawDef && typeof rawDef.validator === 'function'),
      })
    }

    // Detect v-model bindings from emits
    const vModels = emits
      .filter(e => e.startsWith('update:'))
      .map(e => {
        const prop = e.slice('update:'.length)
        return {
          event: e,
          prop,
          directive: prop === 'modelValue' ? 'v-model' : `v-model:${prop}`,
        }
      })

    rawEntries.push({
      id: kebabName,
      displayName,
      registeredName: comp.name || displayName,
      kebabName,
      filePath: compPath.replace('../', 'src/'),
      component: comp,
      source,
      templateSource,
      scriptSource,
      styleSource,
      category: companionService
        ? companionService.directiveName
          ? 'directive'
          : 'service'
        : 'component',
      companionService,
      usesPrimaryTheme,
      usesADSConfig: usesADSConfig || Boolean(companionService?.configDefaults?.length),
      providesKey: provideMatch ? provideMatch[1] : null,
      injectsKey: injectMatch ? injectMatch[1] : null,
      props: propsList,
      slots,
      emits,
      vModels,
      exposed,
    })
  }

  // Link parent-child components sharing provide/inject keys (e.g. ApTabs <-> ApTabsItem)
  for (const entry of rawEntries) {
    if (entry.providesKey) {
      entry.childComponent =
        rawEntries.find(other => other.injectsKey === entry.providesKey) || null
    }
    if (entry.injectsKey) {
      entry.parentComponent =
        rawEntries.find(other => other.providesKey === entry.injectsKey) || null
    }
  }

  // Sort entries cleanly: UI components first (alphabetical), then services & directives
  rawEntries.sort((a, b) => {
    if (a.category === 'component' && b.category !== 'component') return -1
    if (a.category !== 'component' && b.category === 'component') return 1
    return a.displayName.localeCompare(b.displayName)
  })

  return {
    entries: rawEntries,
    defaultsSchema: DEFAULTS,
    palettes: PRIMARY_PALETTE_NAMES,
    shades: PRIMARY_SHADES,
  }
}
