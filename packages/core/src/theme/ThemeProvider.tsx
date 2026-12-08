import { Tooltip as RadixTooltip } from 'radix-ui';
import {
  type CSSProperties,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { generateTheme, normalizeHex, tokensToCssVars } from './colorEngine.js';
import type {
  ContrastLevel,
  GeneratedTheme,
  MotionScheme,
  PaletteVariant,
  RadiusScale,
  ResolvedThemeMode,
  ThemeMode,
} from './types.js';

export interface ThemeContextValue {
  seedColor: string;
  setSeedColor: (hex: string) => void;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  resolvedMode: ResolvedThemeMode;
  variant: PaletteVariant;
  setVariant: (variant: PaletteVariant) => void;
  contrastLevel: ContrastLevel;
  setContrastLevel: (level: ContrastLevel) => void;
  radiusScale: RadiusScale;
  setRadiusScale: (scale: RadiusScale) => void;
  motionScheme: MotionScheme;
  setMotionScheme: (scheme: MotionScheme) => void;
  pauseAnimations: boolean;
  setPauseAnimations: (paused: boolean) => void;
  theme: GeneratedTheme;
  portalContainer: HTMLElement | null;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function applyThemeToElement(
  target: HTMLElement,
  options: {
    seedColor: string;
    mode?: ResolvedThemeMode;
    variant?: PaletteVariant;
    contrastLevel?: ContrastLevel;
    radiusScale?: RadiusScale;
    motionScheme?: MotionScheme;
    pauseAnimations?: boolean;
  },
): GeneratedTheme {
  const theme = generateTheme({
    seedColor: options.seedColor,
    variant: options.variant,
    contrastLevel: options.contrastLevel,
    radiusScale: options.radiusScale,
  });
  const mode = options.mode ?? 'light';
  const activeColors = mode === 'dark' ? theme.dark : theme.light;
  const vars = tokensToCssVars(activeColors, theme.radius);
  target.setAttribute('data-cu-mode', mode);
  target.setAttribute(
    'data-cu-motion',
    options.pauseAnimations ? 'paused' : (options.motionScheme ?? 'expressive'),
  );
  for (const [key, value] of Object.entries(vars)) {
    target.style.setProperty(key, value);
  }
  return theme;
}

export interface ThemeProviderProps {
  children: ReactNode;
  defaultSeedColor?: string;
  defaultMode?: ThemeMode;
  defaultVariant?: PaletteVariant;
  defaultContrastLevel?: ContrastLevel;
  defaultRadiusScale?: RadiusScale;
  defaultMotionScheme?: MotionScheme;
  defaultPauseAnimations?: boolean;
  seedColor?: string;
  mode?: ThemeMode;
  variant?: PaletteVariant;
  contrastLevel?: ContrastLevel;
  radiusScale?: RadiusScale;
  motionScheme?: MotionScheme;
  pauseAnimations?: boolean;
  applyToDocument?: boolean;
}

function getSystemMode(): ResolvedThemeMode {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({
  children,
  defaultSeedColor = '#4F46E5',
  defaultMode = 'light',
  defaultVariant = 'tonal',
  defaultContrastLevel = 0,
  defaultRadiusScale = 'modern',
  defaultMotionScheme = 'expressive',
  defaultPauseAnimations = false,
  seedColor: controlledSeed,
  mode: controlledMode,
  variant: controlledVariant,
  contrastLevel: controlledContrast,
  radiusScale: controlledRadius,
  motionScheme: controlledMotion,
  pauseAnimations: controlledPause,
  applyToDocument = true,
}: ThemeProviderProps) {
  const [internalSeed, setInternalSeed] = useState(() => normalizeHex(defaultSeedColor));
  const [internalMode, setInternalMode] = useState<ThemeMode>(defaultMode);
  const [internalVariant, setInternalVariant] = useState<PaletteVariant>(defaultVariant);
  const [internalContrast, setInternalContrast] = useState<ContrastLevel>(defaultContrastLevel);
  const [internalRadius, setInternalRadius] = useState<RadiusScale>(defaultRadiusScale);
  const [internalMotion, setInternalMotion] = useState<MotionScheme>(defaultMotionScheme);
  const [internalPause, setInternalPause] = useState<boolean>(defaultPauseAnimations);
  const [systemMode, setSystemMode] = useState<ResolvedThemeMode>(() => getSystemMode());
  const [rootElement, setRootElement] = useState<HTMLDivElement | null>(null);

  const seedColor = controlledSeed ?? internalSeed;
  const mode = controlledMode ?? internalMode;
  const variant = controlledVariant ?? internalVariant;
  const contrastLevel = controlledContrast ?? internalContrast;
  const radiusScale = controlledRadius ?? internalRadius;
  const motionScheme = controlledMotion ?? internalMotion;
  const pauseAnimations = controlledPause ?? internalPause;

  useEffect(() => {
    if (mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemMode(mql.matches ? 'dark' : 'light');
    const handler = (event: MediaQueryListEvent) => {
      setSystemMode(event.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [mode]);

  const resolvedMode: ResolvedThemeMode = mode === 'system' ? systemMode : mode;
  const resolvedMotionAttr = pauseAnimations ? 'paused' : motionScheme;

  const theme = useMemo(
    () =>
      generateTheme({
        seedColor,
        variant,
        contrastLevel,
        radiusScale,
      }),
    [seedColor, variant, contrastLevel, radiusScale],
  );

  const cssVars = useMemo(() => {
    const activeColors = resolvedMode === 'dark' ? theme.dark : theme.light;
    return tokensToCssVars(activeColors, theme.radius);
  }, [resolvedMode, theme]);

  useIsomorphicLayoutEffect(() => {
    if (!applyToDocument || typeof document === 'undefined') return;
    const root = document.documentElement;
    const prevMode = root.getAttribute('data-cu-mode');
    const prevMotion = root.getAttribute('data-cu-motion');
    root.setAttribute('data-cu-mode', resolvedMode);
    root.setAttribute('data-cu-motion', resolvedMotionAttr);
    const keys = Object.keys(cssVars);
    for (const [key, value] of Object.entries(cssVars)) {
      root.style.setProperty(key, value);
    }
    return () => {
      for (const key of keys) {
        root.style.removeProperty(key);
      }
      if (prevMode === null) {
        root.removeAttribute('data-cu-mode');
      } else {
        root.setAttribute('data-cu-mode', prevMode);
      }
      if (prevMotion === null) {
        root.removeAttribute('data-cu-motion');
      } else {
        root.setAttribute('data-cu-motion', prevMotion);
      }
    };
  }, [applyToDocument, resolvedMode, resolvedMotionAttr, cssVars]);

  const setSeedColor = useCallback((hex: string) => setInternalSeed(hex), []);
  const setMode = useCallback((next: ThemeMode) => setInternalMode(next), []);
  const setVariant = useCallback((next: PaletteVariant) => setInternalVariant(next), []);
  const setContrastLevel = useCallback((next: ContrastLevel) => setInternalContrast(next), []);
  const setRadiusScale = useCallback((next: RadiusScale) => setInternalRadius(next), []);
  const setMotionScheme = useCallback((next: MotionScheme) => setInternalMotion(next), []);
  const setPauseAnimations = useCallback((next: boolean) => setInternalPause(next), []);

  const portalContainer = applyToDocument ? null : rootElement;

  const value = useMemo<ThemeContextValue>(
    () => ({
      seedColor,
      setSeedColor,
      mode,
      setMode,
      resolvedMode,
      variant,
      setVariant,
      contrastLevel,
      setContrastLevel,
      radiusScale,
      setRadiusScale,
      motionScheme,
      setMotionScheme,
      pauseAnimations,
      setPauseAnimations,
      theme,
      portalContainer,
    }),
    [
      seedColor,
      setSeedColor,
      mode,
      setMode,
      resolvedMode,
      variant,
      setVariant,
      contrastLevel,
      setContrastLevel,
      radiusScale,
      setRadiusScale,
      motionScheme,
      setMotionScheme,
      pauseAnimations,
      setPauseAnimations,
      theme,
      portalContainer,
    ],
  );

  return (
    <ThemeContext.Provider value={value}>
      <RadixTooltip.Provider>
        <div
          ref={setRootElement}
          className="cu-theme-root"
          data-cu-mode={resolvedMode}
          data-cu-motion={resolvedMotionAttr}
          data-cu-scoped={applyToDocument ? undefined : 'true'}
          style={cssVars as CSSProperties}
        >
          {children}
        </div>
      </RadixTooltip.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a <ThemeProvider>.');
  }
  return ctx;
}

export function useOptionalTheme(): ThemeContextValue | null {
  return useContext(ThemeContext);
}
