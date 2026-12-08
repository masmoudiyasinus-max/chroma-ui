import { describe, expect, it } from 'vitest';
import {
  generateTheme,
  getContrastRatio,
  normalizeHex,
  serializeCssTheme,
  serializeJsonTheme,
} from './colorEngine.js';

describe('Dynamic HCT Color Engine', () => {
  const sampleSeeds = ['#4F46E5', '#0D9488', '#DC2626', '#D97706', '#2563EB'];

  it('normalizes 3-digit, 6-digit, and hashless hex strings', () => {
    expect(normalizeHex('4f46e5')).toBe('#4F46E5');
    expect(normalizeHex('#09c')).toBe('#0099CC');
    expect(normalizeHex('invalid', '#112233')).toBe('#112233');
  });

  it('guarantees WCAG AA (>= 4.5:1) contrast for foreground/background pairs across seeds and modes', () => {
    for (const seed of sampleSeeds) {
      const theme = generateTheme({ seedColor: seed, variant: 'tonal', contrastLevel: 0 });
      for (const scheme of [theme.light, theme.dark]) {
        expect(getContrastRatio(scheme.primary, scheme.onPrimary)).toBeGreaterThanOrEqual(4.5);
        expect(
          getContrastRatio(scheme.primaryContainer, scheme.onPrimaryContainer),
        ).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(scheme.surface, scheme.onSurface)).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(scheme.error, scheme.onError)).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(scheme.success, scheme.onSuccess)).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(scheme.warning, scheme.onWarning)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('increases contrast ratio when contrastLevel increases from 0 to 1', () => {
    const standard = generateTheme({ seedColor: '#4F46E5', contrastLevel: 0 });
    const high = generateTheme({ seedColor: '#4F46E5', contrastLevel: 1 });

    const stdRatio = getContrastRatio(standard.light.surface, standard.light.onSurfaceVariant);
    const highRatio = getContrastRatio(high.light.surface, high.light.onSurfaceVariant);
    expect(highRatio).toBeGreaterThan(stdRatio);
  });

  it('produces valid CSS custom property export output with color-scheme', () => {
    const theme = generateTheme({ seedColor: '#4F46E5', radiusScale: 'sharp' });
    const css = serializeCssTheme(theme);
    expect(css).toContain('color-scheme: light;');
    expect(css).toContain('color-scheme: dark;');
    expect(css).toContain('--cu-primary:');
    expect(css).toContain('--cu-surface-container-highest:');
    expect(css).toContain('--cu-radius-md: 6px;');
    expect(css).toContain('[data-cu-mode="dark"]');

    const json = JSON.parse(serializeJsonTheme(theme));
    expect(json.meta.seedColor).toBe('#4F46E5');
    expect(json.color.light.primaryFixed).toBeDefined();
    expect(json.color.dark.primaryFixed).toBeDefined();
  });
});
