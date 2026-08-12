import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#233126', textSecondary: '#667267', textTertiary: '#99A19A',
    background: '#FAF8F2', backgroundElement: '#F0EEE6', backgroundSelected: '#E3EEDC',
    surface: '#FFFFFF', border: '#E8E5DB', primary: '#4E9B57', primarySoft: '#E4F1DF', primaryText: '#FFFFFF',
  },
  dark: {
    text: '#F6F4ED', textSecondary: '#BAC1B9', textTertiary: '#7F8A80',
    background: '#1C211D', backgroundElement: '#292F2A', backgroundSelected: '#394838',
    surface: '#252B26', border: '#343B35', primary: '#79C47D', primarySoft: '#304C32', primaryText: '#132014',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: { sans: 'var(--font-display)', serif: 'var(--font-serif)', rounded: 'var(--font-rounded)', mono: 'var(--font-mono)' },
});

export const Spacing = { half: 2, one: 4, two: 8, three: 16, four: 24, five: 32, six: 64 } as const;
export const Radius = { small: 12, medium: 18, large: 24, pill: 999 } as const;
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
