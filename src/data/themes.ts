export type HardwareThemeId = 'flipper-amber' | 'phosphor-green' | 'sdr-cyan' | 'redteam-crimson';

export interface HardwareTheme {
  id: HardwareThemeId;
  name: string;
  shortLabel: string;
  hardwareRef: string;
  chassis: string;
  panel: string;
  panelElevated: string;
  signal: string;
  signalMuted: string;
  lcdBg: string;
  lcdInk: string;
  ink: string;
  inkMuted: string;
  accentSecondary: string;
}

export const HARDWARE_THEMES: HardwareTheme[] = [
  {
    id: 'flipper-amber',
    name: 'Flipper Amber',
    shortLabel: 'ORANGE',
    hardwareRef: 'Flipper Zero // Backlit LCD',
    chassis: '#090B0E',
    panel: '#12161D',
    panelElevated: '#1A2029',
    signal: '#FF7A00',
    signalMuted: '#B85400',
    lcdBg: '#FF8C1A',
    lcdInk: '#120B03',
    ink: '#F2F4F8',
    inkMuted: '#98A2B3',
    accentSecondary: '#2BFF88',
  },
  {
    id: 'phosphor-green',
    name: 'Matrix Phosphor',
    shortLabel: 'GREEN',
    hardwareRef: 'Proxmark3 // Terminal CRT',
    chassis: '#060A08',
    panel: '#0E1512',
    panelElevated: '#14201B',
    signal: '#2BFF88',
    signalMuted: '#1B9E55',
    lcdBg: '#46F596',
    lcdInk: '#06150C',
    ink: '#ECFAF2',
    inkMuted: '#8FB59F',
    accentSecondary: '#FF8C1A',
  },
  {
    id: 'sdr-cyan',
    name: 'HackRF Spectrum',
    shortLabel: 'CYAN',
    hardwareRef: 'PortaPack // Waterfall SDR',
    chassis: '#070A10',
    panel: '#0F1521',
    panelElevated: '#162033',
    signal: '#38BDF8',
    signalMuted: '#1D74A8',
    lcdBg: '#5CD0FF',
    lcdInk: '#06121C',
    ink: '#EEF6FF',
    inkMuted: '#91A7C4',
    accentSecondary: '#FF7A00',
  },
  {
    id: 'redteam-crimson',
    name: 'Red-Team Ops',
    shortLabel: 'CRIMSON',
    hardwareRef: 'Rubber Ducky // Payload Mode',
    chassis: '#0B080A',
    panel: '#161014',
    panelElevated: '#21171D',
    signal: '#FF3B5C',
    signalMuted: '#A81F37',
    lcdBg: '#FF5C77',
    lcdInk: '#170408',
    ink: '#FBF1F3',
    inkMuted: '#B898A0',
    accentSecondary: '#FFB020',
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
  return 'flipper-amber';
}

export function saveThemeId(id: HardwareThemeId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // ignore storage errors
  }
}

export function applyHardwareTheme(theme: HardwareTheme): void {
  const root = document.documentElement;
  root.style.setProperty('--hw-chassis', theme.chassis);
  root.style.setProperty('--hw-panel', theme.panel);
  root.style.setProperty('--hw-panel-elevated', theme.panelElevated);
  root.style.setProperty('--hw-signal', theme.signal);
  root.style.setProperty('--hw-signal-muted', theme.signalMuted);
  root.style.setProperty('--hw-lcd-bg', theme.lcdBg);
  root.style.setProperty('--hw-lcd-ink', theme.lcdInk);
  root.style.setProperty('--hw-ink', theme.ink);
  root.style.setProperty('--hw-ink-muted', theme.inkMuted);
  root.style.setProperty('--hw-secondary', theme.accentSecondary);
  saveThemeId(theme.id);
}
