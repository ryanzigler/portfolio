export const THEME = {
  dark: {
    accent: '#6fd3ab',
    canvas: '#10110e',
    ink: '#edebe4',
    line: '#2c2d27',
    muted: '#a6a59b',
    surface: '#191a16',
  },
  light: {
    accent: '#0a6847',
    canvas: '#faf9f5',
    ink: '#1a1b16',
    line: '#dedbd0',
    muted: '#5a5950',
    surface: '#f1efe7',
  },
} as const;

type ThemeTokens = (typeof THEME)[keyof typeof THEME];

const toDeclarations = (tokens: ThemeTokens) =>
  Object.entries(tokens)
    .map(([name, value]) => `--${name}:${value}`)
    .join(';');

const LIGHT_RULE = `:root{${toDeclarations(THEME.light)}}`;
const DARK_RULE = `:root{${toDeclarations(THEME.dark)}}`;

export const THEME_CSS = `${LIGHT_RULE}@media (prefers-color-scheme:dark){${DARK_RULE}}`;
