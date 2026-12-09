import '@chroma-ui/react/styles.css';
import './showcase.css';

import { applyThemeToElement, ThemeProvider, ToastProvider } from '@chroma-ui/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { App } from './App.js';

const INITIAL_THEME = {
  seedColor: '#4F46E5',
  mode: 'light' as const,
  variant: 'tonal' as const,
  contrastLevel: 0 as const,
  radiusScale: 'modern' as const,
  motionScheme: 'expressive' as const,
};

if (typeof document !== 'undefined') {
  applyThemeToElement(document.documentElement, INITIAL_THEME);
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <ThemeProvider
        defaultSeedColor={INITIAL_THEME.seedColor}
        defaultMode={INITIAL_THEME.mode}
        defaultVariant={INITIAL_THEME.variant}
        defaultContrastLevel={INITIAL_THEME.contrastLevel}
        defaultRadiusScale={INITIAL_THEME.radiusScale}
        defaultMotionScheme={INITIAL_THEME.motionScheme}
      >
        <ToastProvider>
          <App />
        </ToastProvider>
        <Analytics />
      </ThemeProvider>
    </StrictMode>,
  );
}
