import { describe, expect, it } from 'vitest';
import { generateTheme, tokensToCssVars } from '../theme/colorEngine.js';

interface FsModule {
  existsSync(path: string): boolean;
  readdirSync(path: string): string[];
  readFileSync(path: string, encoding: 'utf8'): string;
}

interface PathModule {
  dirname(p: string): string;
  resolve(...paths: string[]): string;
}

interface UrlModule {
  fileURLToPath(url: string): string;
}

async function loadNodeModules(): Promise<{ fs: FsModule; path: PathModule; url: UrlModule }> {
  const fsId = 'node:fs';
  const pathId = 'node:path';
  const urlId = 'node:url';
  const [fs, path, url] = await Promise.all([
    import(/* @vite-ignore */ fsId) as Promise<FsModule>,
    import(/* @vite-ignore */ pathId) as Promise<PathModule>,
    import(/* @vite-ignore */ urlId) as Promise<UrlModule>,
  ]);
  return { fs, path, url };
}

function extractRuleBlock(css: string, selectorStart: string): string {
  const idx = css.indexOf(selectorStart);
  if (idx === -1) return '';
  const open = css.indexOf('{', idx);
  if (open === -1) return '';
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') {
      depth--;
      if (depth === 0) return css.slice(open, i + 1);
    }
  }
  return '';
}

describe('UI Layer-Tree & CSS Architectural Invariants', async () => {
  const { fs, path, url } = await loadNodeModules();
  const here = path.dirname(url.fileURLToPath(import.meta.url));
  const coreCssPath = path.resolve(here, 'styles.css');
  const showcaseCssPath = path.resolve(here, '../../../../apps/showcase/src/showcase.css');
  const componentsDir = path.resolve(here, '../components');

  const coreCss = fs.readFileSync(coreCssPath, 'utf8');
  const showcaseCss = fs.existsSync(showcaseCssPath)
    ? fs.readFileSync(showcaseCssPath, 'utf8')
    : '';

  it('protects position: sticky ancestors using overflow-x: clip instead of overflow-x: hidden', () => {
    expect(showcaseCss).not.toMatch(/overflow-x\s*:\s*hidden/);
    expect(showcaseCss).toContain('overflow-x: clip');
    const railBlock = extractRuleBlock(showcaseCss, '.m3-rail-sticky');
    expect(railBlock).toContain('position: sticky');
    expect(railBlock).toContain('100dvh');

    const navRailBlock = extractRuleBlock(coreCss, '.cu-nav-rail {');
    const shellBlock = extractRuleBlock(showcaseCss, '.m3-shell');
    expect(navRailBlock).toContain('overflow-x: clip');
    expect(navRailBlock).toContain('width: 96px');
    expect(shellBlock).toContain('grid-template-columns: 96px');
  });

  it('bans transition: all across core and showcase stylesheets', () => {
    expect(coreCss).not.toMatch(/transition\s*:\s*all\b/i);
    expect(showcaseCss).not.toMatch(/transition\s*:\s*all\b/i);
  });

  it('bans !important overrides outside paused motion freeze rule', () => {
    const stripped = coreCss.replace(/\[data-cu-motion=['"]paused['"]\]\s*\*[\s\S]*?\}/g, '');
    expect(stripped).not.toContain('!important');
    expect(showcaseCss).not.toContain('!important');
  });

  it('defines every --cu-* CSS custom property referenced across stylesheets', () => {
    const theme = generateTheme({ seedColor: '#4F46E5' });
    const runtimeVars = new Set(Object.keys(tokensToCssVars(theme.light, theme.radius)));
    const declaredVars = new Set<string>(runtimeVars);

    for (const match of coreCss.matchAll(/(--cu-[a-z0-9-]+)\s*:/gi)) {
      declaredVars.add(match[1]);
    }
    for (const match of showcaseCss.matchAll(/(--cu-[a-z0-9-]+)\s*:/gi)) {
      declaredVars.add(match[1]);
    }

    const undefinedRefs: string[] = [];
    for (const cssText of [coreCss, showcaseCss]) {
      for (const match of cssText.matchAll(/var\(\s*(--cu-[a-z0-9-]+)\s*(?:,|\))/gi)) {
        const token = match[1];
        if (!declaredVars.has(token)) {
          undefinedRefs.push(token);
        }
      }
    }
    expect(undefinedRefs).toEqual([]);
  });

  it('enforces horizontal hug sizing on inline horizontal control groups', () => {
    for (const selector of [
      '.cu-segmented {',
      '.cu-btn-group {',
      '.cu-split-btn {',
      '.cu-tabs-list--pill {',
    ]) {
      const block = extractRuleBlock(coreCss, selector);
      expect(block, `${selector} missing align-self: flex-start`).toContain(
        'align-self: flex-start',
      );
      expect(block, `${selector} missing width: fit-content`).toContain('width: fit-content');
    }

    // Verify M3 standard motion curve, M3 sleek scrollbars, and Fill-Height carousel slides
    expect(coreCss).toContain('--cu-ease-standard: cubic-bezier(0.2, 0, 0, 1)');
    expect(coreCss).toContain('::-webkit-scrollbar-button');
    const slideBlock = extractRuleBlock(coreCss, '.cu-carousel-slide {');
    expect(slideBlock).toContain('display: flex');
    const slideChildBlock = extractRuleBlock(coreCss, '.cu-carousel-slide > * {');
    expect(slideChildBlock).toContain('height: 100%');
  });

  it('prevents non-uniform SVG stretching (preserveAspectRatio="none") in components', () => {
    const tsxFiles = fs.readdirSync(componentsDir).filter((f: string) => f.endsWith('.tsx'));
    for (const file of tsxFiles) {
      const content = fs.readFileSync(path.resolve(componentsDir, file), 'utf8');
      expect(content, `${file} contains preserveAspectRatio="none"`).not.toContain(
        'preserveAspectRatio="none"',
      );
    }
  });
});
