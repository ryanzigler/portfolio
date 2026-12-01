export const THEME = {
  accent: '#c5f06a',
  canvas: '#0b0c0a',
  ink: '#f2f1ea',
  line: '#2a2b25',
  muted: '#a3a297',
  raised: '#1c1d19',
  soft: '#c8c7bc',
  surface: '#121310',
  warn: '#e8b04a',
} as const;

const THEME_DECLARATIONS = Object.entries(THEME)
  .map(([name, value]) => `--${name}:${value}`)
  .join(';');

export const THEME_CSS = `:root{${THEME_DECLARATIONS}}`;
