export type Option2ThemeId =
  | 'Neon Green'
  | 'Electric Blue'
  | 'Cyber Purple'
  | 'Tech Cyan'
  | 'Cyber Yellow';

export interface Option2Theme {
  id: Option2ThemeId;
  primary: string;
  background: string;
  secondary: string;
  text: string;
  accent: string;
  card: string;
  gradientStart: string;
  gradientEnd: string;
}

export const OPTION2_THEMES: Option2Theme[] = [
  {
    id: 'Neon Green',
    primary: '#79e593',
    background: '#0B0F14',
    secondary: '#1F2937',
    text: '#E5E7EB',
    accent: '#79e593',
    card: '#1F2937',
    gradientStart: '#0B0F14',
    gradientEnd: '#1F2937',
  },
  {
    id: 'Electric Blue',
    primary: '#00D4FF',
    background: '#0A0F1A',
    secondary: '#1E293B',
    text: '#F8FAFC',
    accent: '#00D4FF',
    card: '#1E293B',
    gradientStart: '#0A0F1A',
    gradientEnd: '#1E293B',
  },
  {
    id: 'Cyber Purple',
    primary: '#8B5CF6',
    background: '#0B0B14',
    secondary: '#1F2937',
    text: '#E9D5FF',
    accent: '#8B5CF6',
    card: '#1F2937',
    gradientStart: '#0B0B14',
    gradientEnd: '#1F2937',
  },
  {
    id: 'Tech Cyan',
    primary: '#00FFC6',
    background: '#0A0A0A',
    secondary: '#1A1F2E',
    text: '#FFFFFF',
    accent: '#00FFC6',
    card: '#1A1F2E',
    gradientStart: '#0A0A0A',
    gradientEnd: '#1A1F2E',
  },
  {
    id: 'Cyber Yellow',
    primary: '#FFD600',
    background: '#0B0D12',
    secondary: '#252525',
    text: '#F5F5F5',
    accent: '#FFD600',
    card: '#252525',
    gradientStart: '#0B0D12',
    gradientEnd: '#252525',
  },
];

export const OPTION2_ROUTES = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'events', label: 'Events', path: '/events' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'achievements', label: 'Achievements', path: '/achievements' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'contact', label: 'Contact', path: '/contact' },
] as const;

export const FONT_CHOICES: Record<string, string> = {
  Orbitron: "'Orbitron', sans-serif",
  'Space Grotesk': "'Space Grotesk', sans-serif",
  Rajdhani: "'Rajdhani', sans-serif",
  'Exo 2': "'Exo 2', sans-serif",
  Audiowide: "'Audiowide', sans-serif",
};

const THEME_STORAGE_KEY = 'aegis-theme';
const FONT_STORAGE_KEY = 'aegis-type';

export function getThemeById(id: string | null | undefined): Option2Theme {
  return OPTION2_THEMES.find((t) => t.id === id) ?? OPTION2_THEMES[0];
}

export function loadSavedThemeId(): Option2ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && OPTION2_THEMES.some((t) => t.id === saved)) {
      return saved as Option2ThemeId;
    }
  } catch {
    // ignore storage errors
  }
  return 'Neon Green';
}

export function loadSavedTypeface(): string {
  try {
    const saved = localStorage.getItem(FONT_STORAGE_KEY);
    if (saved && Object.hasOwn(FONT_CHOICES, saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return '';
}

export function applyOption2Theme(theme: Option2Theme): void {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme.id);
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--background', theme.background);
  root.style.setProperty('--secondary', theme.secondary);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--card', theme.card);
  root.style.setProperty('--gradientStart', theme.gradientStart);
  root.style.setProperty('--gradientEnd', theme.gradientEnd);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // ignore storage errors
  }
}

export function applyOption2Typeface(fontKey: string): void {
  const root = document.documentElement;
  if (fontKey && Object.hasOwn(FONT_CHOICES, fontKey)) {
    root.dataset.typeface = fontKey;
    root.style.setProperty('--userFont', FONT_CHOICES[fontKey]);
  } else {
    delete root.dataset.typeface;
    root.style.setProperty('--userFont', 'inherit');
  }

  try {
    if (fontKey && Object.hasOwn(FONT_CHOICES, fontKey)) {
      localStorage.setItem(FONT_STORAGE_KEY, fontKey);
    } else {
      localStorage.removeItem(FONT_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}
