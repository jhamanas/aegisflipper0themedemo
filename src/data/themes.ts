export type HardwareThemeId =
  | 'futuristic'
  | 'flipper'
  | 'dark'
  | 'light'
  | 'minimal';

export interface HardwareTheme {
  id: HardwareThemeId;
  name: string;
  shortLabel: string;
  hardwareRef: string;
  // AEGIS.html core visual tokens
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  card: string;
  gradientStart: string;
  gradientEnd: string;
  ink: string;
  line: string;
  isLightSurface: boolean;
  // Hardware tool workbench & component schematic tokens
  chassis: string;
  panel: string;
  panelElevated: string;
  signal: string;
  signalMuted: string;
  lcdBg: string;
  lcdInk: string;
  hwInk: string;
  inkMuted: string;
  accentSecondary: string;
}

export const HARDWARE_THEMES: HardwareTheme[] = [
  {
    id: 'futuristic',
    name: 'Futuristic',
    shortLabel: 'MINT',
    hardwareRef: 'AEGIS-ZERO // Phosphor Mint Shell',
    primary: '#62ff91',
    secondary: '#dff9ef',
    accent: '#ffb941',
    background: '#081618',
    text: '#ecfff5',
    card: '#14292b',
    gradientStart: '#ebfff5',
    gradientEnd: '#68ff97',
    ink: '#081719',
    line: 'rgba(98, 255, 145, 0.24)',
    isLightSurface: false,
    chassis: '#081618',
    panel: '#102224',
    panelElevated: '#163033',
    signal: '#62ff91',
    signalMuted: '#28a95d',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    hwInk: '#ecfff5',
    inkMuted: '#9ad3ba',
    accentSecondary: '#ffb941',
  },
  {
    id: 'flipper',
    name: 'Flipper Orange',
    shortLabel: 'FLIPPER',
    hardwareRef: 'Flipper Zero // Signature Backlit LCD',
    primary: '#ff8a1f',
    secondary: '#fff1e0',
    accent: '#62ff91',
    background: '#0b0a09',
    text: '#fff6ec',
    card: '#191410',
    gradientStart: '#fff5e9',
    gradientEnd: '#ff8c1a',
    ink: '#120b03',
    line: 'rgba(255, 138, 31, 0.28)',
    isLightSurface: false,
    chassis: '#0b0a09',
    panel: '#15120f',
    panelElevated: '#201a14',
    signal: '#ff8a1f',
    signalMuted: '#b55600',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    hwInk: '#fff6ec',
    inkMuted: '#c8b29b',
    accentSecondary: '#62ff91',
  },
  {
    id: 'dark',
    name: 'Cyber Dark',
    shortLabel: 'DARK',
    hardwareRef: 'PortaPack SDR // Waterfall Blue',
    primary: '#a6d6ff',
    secondary: '#cbe1ee',
    accent: '#ff9a82',
    background: '#070a11',
    text: '#f2f5ff',
    card: '#142233',
    gradientStart: '#e2efff',
    gradientEnd: '#83bff4',
    ink: '#07111a',
    line: 'rgba(166, 214, 255, 0.24)',
    isLightSurface: false,
    chassis: '#070a11',
    panel: '#0f1826',
    panelElevated: '#162438',
    signal: '#a6d6ff',
    signalMuted: '#4c88b8',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    hwInk: '#f2f5ff',
    inkMuted: '#99b6d4',
    accentSecondary: '#ff9a82',
  },
  {
    id: 'light',
    name: 'Daylight Lab',
    shortLabel: 'LIGHT',
    hardwareRef: 'Cleanroom ESD // Mint Daylight',
    primary: '#86f5ab',
    secondary: '#edfff4',
    accent: '#ee8134',
    background: '#f7fbf6',
    text: '#0b201e',
    card: '#d7e9df',
    gradientStart: '#ffffff',
    gradientEnd: '#a4efc3',
    ink: '#081719',
    line: 'rgba(11, 32, 30, 0.18)',
    isLightSurface: true,
    chassis: '#f7fbf6',
    panel: '#e8f4ec',
    panelElevated: '#d7e9df',
    signal: '#0c8a4b',
    signalMuted: '#12643b',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    hwInk: '#0b201e',
    inkMuted: '#3b5d57',
    accentSecondary: '#ee8134',
  },
  {
    id: 'minimal',
    name: 'Minimal Mono',
    shortLabel: 'MINIMAL',
    hardwareRef: 'Hardware Blueprint // Warm Stone',
    primary: '#deded8',
    secondary: '#f4f3ed',
    accent: '#d46236',
    background: '#f3f2ed',
    text: '#171714',
    card: '#e1e0d8',
    gradientStart: '#f7f7f6',
    gradientEnd: '#c4c4bf',
    ink: '#171714',
    line: 'rgba(23, 23, 20, 0.2)',
    isLightSurface: true,
    chassis: '#f3f2ed',
    panel: '#eae9e2',
    panelElevated: '#e1e0d8',
    signal: '#c85024',
    signalMuted: '#8c391b',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    hwInk: '#171714',
    inkMuted: '#535249',
    accentSecondary: '#d46236',
  },
];

const STORAGE_KEY = 'aegis-tool-theme-mode';

export function getThemeById(id: string | null | undefined): HardwareTheme {
  return HARDWARE_THEMES.find((t) => t.id === id) ?? HARDWARE_THEMES[0];
}

export function loadSavedThemeId(): HardwareThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && HARDWARE_THEMES.some((t) => t.id === saved)) {
      return saved as HardwareThemeId;
    }
  } catch {
    // ignore storage errors
  }
  return 'futuristic';
}

export function applyHardwareTheme(theme: HardwareTheme): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme.id);

  // AEGIS visual palette variables
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--secondary', theme.secondary);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--background', theme.background);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--card', theme.card);
  root.style.setProperty('--gradientStart', theme.gradientStart);
  root.style.setProperty('--gradientEnd', theme.gradientEnd);
  root.style.setProperty('--ink', theme.ink);
  root.style.setProperty('--line', theme.line);

  // Hardware schematic + existing component CSS tokens
  root.style.setProperty('--hw-chassis', theme.chassis);
  root.style.setProperty('--hw-panel', theme.panel);
  root.style.setProperty('--hw-panel-elevated', theme.panelElevated);
  root.style.setProperty('--hw-signal', theme.signal);
  root.style.setProperty('--hw-signal-muted', theme.signalMuted);
  root.style.setProperty('--hw-lcd-bg', theme.lcdBg);
  root.style.setProperty('--hw-lcd-ink', theme.lcdInk);
  root.style.setProperty('--hw-ink', theme.hwInk);
  root.style.setProperty('--hw-ink-muted', theme.inkMuted);
  root.style.setProperty('--hw-accent-secondary', theme.accentSecondary);

  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // ignore storage errors
  }
}
