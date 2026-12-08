export type ThemeMode = 'light' | 'dark' | 'system';

export type ResolvedThemeMode = 'light' | 'dark';

export type PaletteVariant = 'tonal' | 'vibrant' | 'monochrome' | 'content';

export type ContrastLevel = 0 | 0.5 | 1;

export type RadiusScale = 'sharp' | 'modern' | 'soft';

export type MotionScheme = 'expressive' | 'standard';

export interface ColorTokens {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  primaryFixed: string;
  primaryFixedDim: string;
  onPrimaryFixed: string;
  onPrimaryFixedVariant: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  secondaryFixed: string;
  secondaryFixedDim: string;
  onSecondaryFixed: string;
  onSecondaryFixedVariant: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  tertiaryFixed: string;
  tertiaryFixedDim: string;
  onTertiaryFixed: string;
  onTertiaryFixedVariant: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  success: string;
  onSuccess: string;
  successContainer: string;
  onSuccessContainer: string;
  warning: string;
  onWarning: string;
  warningContainer: string;
  onWarningContainer: string;
  surface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  inverseSurface: string;
  inverseOnSurface: string;
  inversePrimary: string;
  scrim: string;
  shadow: string;
}

export interface RadiusTokens {
  none: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  lgInc: string;
  xl: string;
  xlInc: string;
  xxl: string;
  full: string;
}

export interface GeneratedTheme {
  seedColor: string;
  variant: PaletteVariant;
  contrastLevel: ContrastLevel;
  radiusScale: RadiusScale;
  hct: {
    hue: number;
    chroma: number;
    tone: number;
  };
  light: ColorTokens;
  dark: ColorTokens;
  radius: RadiusTokens;
}

export interface GenerateThemeOptions {
  seedColor: string;
  variant?: PaletteVariant;
  contrastLevel?: ContrastLevel;
  radiusScale?: RadiusScale;
}
