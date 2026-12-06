import { Platform, ViewStyle } from 'react-native';

export const colors = {
  background: '#0F1311',
  surface: '#161C19',
  surfaceAccent: '#243A30',
  badge: '#2D4A3B',
  border: '#2A322E',
  textPrimary: '#FFFFFF',
  textSecondary: '#CFCFCF',
  textMuted: '#9A9A9A',
  positive: '#7FC79A',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 } as const;

export const radii = { sm: 8, md: 14, lg: 20, pill: 999 } as const;

export const typography = {
  size: { caption: 12, body: 14, title: 18, headline: 24 },
  weight: { regular: '400', semibold: '600', bold: '700' },
} as const;

export const shadows = {
  card: (Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
    },
    android: { elevation: 6 },
  }) ?? {}) as ViewStyle,
} as const;

export const theme = { colors, spacing, radii, typography, shadows } as const;
export type Theme = typeof theme;
