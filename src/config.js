import { inject } from 'vue'
import { createPrimaryStyle } from './theme.js'

export const ADS_CONFIG_KEY = Symbol('ADS_CONFIG')

export const DEFAULTS = {
  dialog: {
    confirmText: 'Confirm',
    dismissText: 'Dismiss',
    confirmButtonType: 'default',
    canCancel: true,
    canConfirm: true,
  },
  select: {
    placeholder: 'Select an option',
    searchPlaceholder: 'Typing to search',
    noSearchResultText: 'No results found',
  },
  input: {
    selectText: 'Select File',
    dragText: 'Drop your file here or click to select',
  },
  table: {
    prevText: 'Prev',
    nextText: 'Next',
  },
  datePicker: {
    placeholder: 'Select date',
    todayText: 'Today',
    clearText: 'Clear',
    selectTimeText: 'Select Time',
  },
  modal: {
    dismissText: 'Dismiss',
  },
  toast: {
    duration: 4500,
  },
}

export function createADSConfig(options = {}) {
  const defaultOverrides = Object.fromEntries(Object.entries(DEFAULTS).map(([group, values]) => [
    group,
    Object.fromEntries(
      Object.keys(values)
        .filter(key => options?.defaults?.[group]?.[key] !== undefined)
        .map(key => [key, options.defaults[group][key]]),
    ),
  ]))
  const defaults = Object.fromEntries(Object.entries(DEFAULTS).map(([group, values]) => [
    group,
    { ...values, ...defaultOverrides[group] },
  ]))

  return {
    defaults,
    defaultOverrides,
    themeStyle: createPrimaryStyle(options?.theme?.primary),
  }
}

const fallbackConfig = createADSConfig()

export function projectDefault(group, key) {
  return inject(ADS_CONFIG_KEY, fallbackConfig).defaults[group][key]
}

export function appConfig(app) {
  return app._context.provides[ADS_CONFIG_KEY] || fallbackConfig
}

export function normalizePrimaryType(type) {
  return typeof type === 'string' ? type.replace(/^primary(?= |$)/, 'default') : type
}

export const primaryThemeMixin = {
  inject: {
    adsConfig: {
      from: ADS_CONFIG_KEY,
      default: () => fallbackConfig,
    },
  },
  computed: {
    adsThemeStyle() {
      return this.adsConfig.themeStyle
    },
    adsType() {
      return normalizePrimaryType(this.type)
    },
  },
}
