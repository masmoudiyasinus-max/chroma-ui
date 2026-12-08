import {
  argbFromHex,
  Blend,
  Contrast,
  DynamicColor,
  type DynamicScheme,
  Hct,
  hexFromArgb,
  MaterialDynamicColors,
  SchemeContent,
  SchemeMonochrome,
  SchemeTonalSpot,
  SchemeVibrant,
  sourceColorFromImage,
  TonalPalette,
} from '@material/material-color-utilities';
import type {
  ColorTokens,
  ContrastLevel,
  GeneratedTheme,
  GenerateThemeOptions,
  PaletteVariant,
  RadiusScale,
  RadiusTokens,
  ResolvedThemeMode,
} from './types.js';

const RADIUS_PRESETS: Record<RadiusScale, RadiusTokens> = {
  sharp: {
    none: '0px',
    xs: '2px',
    sm: '4px',
    md: '6px',
    lg: '8px',
    lgInc: '10px',
    xl: '14px',
    xlInc: '16px',
    xxl: '24px',
    full: '9999px',
  },
  modern: {
    none: '0px',
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    lgInc: '20px',
    xl: '28px',
    xlInc: '32px',
    xxl: '48px',
    full: '9999px',
  },
  soft: {
    none: '0px',
    xs: '6px',
    sm: '12px',
    md: '16px',
    lg: '22px',
    lgInc: '26px',
    xl: '34px',
    xlInc: '40px',
    xxl: '56px',
    full: '9999px',
  },
};

const BASE_SUCCESS_HEX = '#16A34A';
const BASE_WARNING_HEX = '#D97706';

export function normalizeHex(input: string, fallback = '#4F46E5'): string {
  if (typeof input !== 'string') {
    return fallback;
  }
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  return fallback;
}

function createScheme(
  sourceHct: Hct,
  isDark: boolean,
  variant: PaletteVariant,
  contrastLevel: ContrastLevel,
): DynamicScheme {
  switch (variant) {
    case 'vibrant':
      return new SchemeVibrant(sourceHct, isDark, contrastLevel);
    case 'monochrome':
      return new SchemeMonochrome(sourceHct, isDark, contrastLevel);
    case 'content':
      return new SchemeContent(sourceHct, isDark, contrastLevel);
    default:
      return new SchemeTonalSpot(sourceHct, isDark, contrastLevel);
  }
}

function buildHarmonizedSemanticPair(
  baseHex: string,
  sourceArgb: number,
  isDark: boolean,
  contrastLevel: ContrastLevel,
): {
  main: string;
  onMain: string;
  container: string;
  onContainer: string;
} {
  const harmonizedArgb = Blend.harmonize(argbFromHex(baseHex), sourceArgb);
  const palette = TonalPalette.fromInt(harmonizedArgb);
  const minRatio = contrastLevel >= 1 ? 7 : contrastLevel >= 0.5 ? 5.5 : 4.5;

  const mainTone = isDark ? (contrastLevel >= 0.5 ? 84 : 78) : contrastLevel >= 0.5 ? 30 : 36;
  const preferredOnMainTone = isDark ? (contrastLevel >= 1 ? 10 : 16) : 100;
  const onMainTone =
    Contrast.ratioOfTones(mainTone, preferredOnMainTone) >= minRatio
      ? preferredOnMainTone
      : DynamicColor.foregroundTone(mainTone, minRatio);

  const containerTone = isDark ? 22 : 92;
  const preferredOnContainerTone = isDark
    ? contrastLevel >= 1
      ? 96
      : 92
    : contrastLevel >= 1
      ? 10
      : 16;
  const onContainerTone =
    Contrast.ratioOfTones(containerTone, preferredOnContainerTone) >= minRatio
      ? preferredOnContainerTone
      : DynamicColor.foregroundTone(containerTone, minRatio);

  return {
    main: hexFromArgb(palette.tone(mainTone)),
    onMain: hexFromArgb(palette.tone(onMainTone)),
    container: hexFromArgb(palette.tone(containerTone)),
    onContainer: hexFromArgb(palette.tone(onContainerTone)),
  };
}

function extractColorTokens(
  scheme: DynamicScheme,
  sourceArgb: number,
  isDark: boolean,
  contrastLevel: ContrastLevel,
): ColorTokens {
  const hex = (dc: DynamicColor) => hexFromArgb(dc.getArgb(scheme));
  const success = buildHarmonizedSemanticPair(BASE_SUCCESS_HEX, sourceArgb, isDark, contrastLevel);
  const warning = buildHarmonizedSemanticPair(BASE_WARNING_HEX, sourceArgb, isDark, contrastLevel);

  return {
    primary: hex(MaterialDynamicColors.primary),
    onPrimary: hex(MaterialDynamicColors.onPrimary),
    primaryContainer: hex(MaterialDynamicColors.primaryContainer),
    onPrimaryContainer: hex(MaterialDynamicColors.onPrimaryContainer),
    primaryFixed: hex(MaterialDynamicColors.primaryFixed),
    primaryFixedDim: hex(MaterialDynamicColors.primaryFixedDim),
    onPrimaryFixed: hex(MaterialDynamicColors.onPrimaryFixed),
    onPrimaryFixedVariant: hex(MaterialDynamicColors.onPrimaryFixedVariant),
    secondary: hex(MaterialDynamicColors.secondary),
    onSecondary: hex(MaterialDynamicColors.onSecondary),
    secondaryContainer: hex(MaterialDynamicColors.secondaryContainer),
    onSecondaryContainer: hex(MaterialDynamicColors.onSecondaryContainer),
    secondaryFixed: hex(MaterialDynamicColors.secondaryFixed),
    secondaryFixedDim: hex(MaterialDynamicColors.secondaryFixedDim),
    onSecondaryFixed: hex(MaterialDynamicColors.onSecondaryFixed),
    onSecondaryFixedVariant: hex(MaterialDynamicColors.onSecondaryFixedVariant),
    tertiary: hex(MaterialDynamicColors.tertiary),
    onTertiary: hex(MaterialDynamicColors.onTertiary),
    tertiaryContainer: hex(MaterialDynamicColors.tertiaryContainer),
    onTertiaryContainer: hex(MaterialDynamicColors.onTertiaryContainer),
    tertiaryFixed: hex(MaterialDynamicColors.tertiaryFixed),
    tertiaryFixedDim: hex(MaterialDynamicColors.tertiaryFixedDim),
    onTertiaryFixed: hex(MaterialDynamicColors.onTertiaryFixed),
    onTertiaryFixedVariant: hex(MaterialDynamicColors.onTertiaryFixedVariant),
    error: hex(MaterialDynamicColors.error),
    onError: hex(MaterialDynamicColors.onError),
    errorContainer: hex(MaterialDynamicColors.errorContainer),
    onErrorContainer: hex(MaterialDynamicColors.onErrorContainer),
    success: success.main,
    onSuccess: success.onMain,
    successContainer: success.container,
    onSuccessContainer: success.onContainer,
    warning: warning.main,
    onWarning: warning.onMain,
    warningContainer: warning.container,
    onWarningContainer: warning.onContainer,
    surface: hex(MaterialDynamicColors.surface),
    surfaceDim: hex(MaterialDynamicColors.surfaceDim),
    surfaceBright: hex(MaterialDynamicColors.surfaceBright),
    surfaceContainerLowest: hex(MaterialDynamicColors.surfaceContainerLowest),
    surfaceContainerLow: hex(MaterialDynamicColors.surfaceContainerLow),
    surfaceContainer: hex(MaterialDynamicColors.surfaceContainer),
    surfaceContainerHigh: hex(MaterialDynamicColors.surfaceContainerHigh),
    surfaceContainerHighest: hex(MaterialDynamicColors.surfaceContainerHighest),
    onSurface: hex(MaterialDynamicColors.onSurface),
    onSurfaceVariant: hex(MaterialDynamicColors.onSurfaceVariant),
    outline: hex(MaterialDynamicColors.outline),
    outlineVariant: hex(MaterialDynamicColors.outlineVariant),
    inverseSurface: hex(MaterialDynamicColors.inverseSurface),
    inverseOnSurface: hex(MaterialDynamicColors.inverseOnSurface),
    inversePrimary: hex(MaterialDynamicColors.inversePrimary),
    scrim: hex(MaterialDynamicColors.scrim),
    shadow: hex(MaterialDynamicColors.shadow),
  };
}

export function generateTheme(options: GenerateThemeOptions): GeneratedTheme {
  const seedColor = normalizeHex(options.seedColor);
  const variant: PaletteVariant = options.variant ?? 'tonal';
  const contrastLevel: ContrastLevel = options.contrastLevel ?? 0;
  const radiusScale: RadiusScale = options.radiusScale ?? 'modern';

  const sourceArgb = argbFromHex(seedColor);
  const sourceHct = Hct.fromInt(sourceArgb);

  const lightScheme = createScheme(sourceHct, false, variant, contrastLevel);
  const darkScheme = createScheme(sourceHct, true, variant, contrastLevel);

  return {
    seedColor,
    variant,
    contrastLevel,
    radiusScale,
    hct: {
      hue: Number(sourceHct.hue.toFixed(1)),
      chroma: Number(sourceHct.chroma.toFixed(1)),
      tone: Number(sourceHct.tone.toFixed(1)),
    },
    light: extractColorTokens(lightScheme, sourceArgb, false, contrastLevel),
    dark: extractColorTokens(darkScheme, sourceArgb, true, contrastLevel),
    radius: RADIUS_PRESETS[radiusScale],
  };
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const toneA = Hct.fromInt(argbFromHex(normalizeHex(hexA))).tone;
  const toneB = Hct.fromInt(argbFromHex(normalizeHex(hexB))).tone;
  return Number(Contrast.ratioOfTones(toneA, toneB).toFixed(2));
}

function camelToKebab(value: string): string {
  return value.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

export function tokensToCssVars(colors: ColorTokens, radius: RadiusTokens): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [key, value] of Object.entries(colors)) {
    vars[`--cu-${camelToKebab(key)}`] = value;
  }

  for (const [key, value] of Object.entries(radius)) {
    vars[`--cu-radius-${camelToKebab(key)}`] = value;
  }

  return vars;
}

export function serializeCssTheme(theme: GeneratedTheme, mode?: ResolvedThemeMode): string {
  const formatBlock = (
    selector: string,
    colors: ColorTokens,
    includeRadius: boolean,
    colorScheme: ResolvedThemeMode,
  ) => {
    const vars = tokensToCssVars(colors, theme.radius);
    const lines = [
      `  color-scheme: ${colorScheme};`,
      ...Object.entries(vars)
        .filter(([k]) => includeRadius || !k.startsWith('--cu-radius-'))
        .map(([k, v]) => `  ${k}: ${v};`),
    ];
    return `${selector} {\n${lines.join('\n')}\n}`;
  };

  if (mode === 'light') {
    return formatBlock(':root', theme.light, true, 'light');
  }
  if (mode === 'dark') {
    return formatBlock(':root', theme.dark, true, 'dark');
  }

  return [
    `/* Chroma UI Theme — Seed: ${theme.seedColor} (${theme.variant}) */`,
    formatBlock(':root, [data-cu-mode="light"]', theme.light, true, 'light'),
    '',
    formatBlock('[data-cu-mode="dark"]', theme.dark, false, 'dark'),
  ].join('\n');
}

export async function extractSeedFromImage(image: HTMLImageElement): Promise<string> {
  const argb = await sourceColorFromImage(image);
  return normalizeHex(hexFromArgb(argb));
}

export function serializeJsonTheme(theme: GeneratedTheme): string {
  return JSON.stringify(
    {
      $schema: 'https://tr.designtokens.org/format/',
      meta: {
        generator: 'Chroma UI',
        seedColor: theme.seedColor,
        variant: theme.variant,
        contrastLevel: theme.contrastLevel,
        radiusScale: theme.radiusScale,
        hct: theme.hct,
      },
      color: {
        light: theme.light,
        dark: theme.dark,
      },
      radius: theme.radius,
    },
    null,
    2,
  );
}
