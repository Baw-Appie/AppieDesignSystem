import colors from 'tailwindcss/colors'

export const PRIMARY_PALETTE_NAMES = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
]

export const PRIMARY_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

export function colorChannels(hex) {
  return [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16)).join(' ')
}

export function primaryColorTokens(palette) {
  return Object.fromEntries(PRIMARY_SHADES.map(shade => [
    shade,
    `rgb(var(--ap-primary-${shade}, ${colorChannels(palette[shade])}) / <alpha-value>)`,
  ]))
}

export function createPrimaryStyle(primary) {
  const supported = PRIMARY_PALETTE_NAMES.includes(primary)
  if (primary !== undefined && !supported) {
    console.warn(`[ADS] Unsupported primary palette: ${String(primary)}. Using existing colors.`)
  }

  return Object.fromEntries(PRIMARY_SHADES.map(shade => [
    `--ap-primary-${shade}`,
    supported ? colorChannels(colors[primary][shade]) : 'initial',
  ]))
}
