import {
  Avatar,
  Badge,
  Button,
  DropdownMenuItem,
  ExpressiveShape,
  ExtendedFAB,
  LinearProgress,
  LoadingIndicator,
  SegmentedButtonGroup,
  SplitButton,
  Typography,
  useTheme,
} from '@chroma-ui/react';
import { ArrowRight, Layers, Palette, Plus, Shapes, Sparkles } from 'lucide-react';
import { useState } from 'react';

export interface HomeOverviewProps {
  onNavigate: (section: string) => void;
  onOpenStudio: () => void;
}

export function HomeOverview({ onNavigate, onOpenStudio }: HomeOverviewProps) {
  const { theme } = useTheme();
  const [heroView, setHeroView] = useState('expressive');
  const [createdCount, setCreatedCount] = useState(0);
  const [deployTarget, setDeployTarget] = useState('Production');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <section className="m3-hero-grid">
        <div className="m3-hero-panel">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="studio-row">
              <Badge tone="primary">Chroma UI • Material 3 Architecture</Badge>
              <Badge tone="neutral">Seed {theme.seedColor}</Badge>
            </div>
            <Typography variant="display-medium" emphasized>
              Expressive Design System for the Modern Web
            </Typography>
            <Typography variant="body-large" color="muted">
              Perceptual HCT dynamic color, 30-style typography, M3 Expressive geometric shapes,
              pointer ripples, and 38+ accessible React components.
            </Typography>
          </div>

          <div className="studio-row" style={{ justifyContent: 'space-between' }}>
            <div className="studio-row">
              <Button
                size="lg"
                variant="filled"
                trailingIcon={<ArrowRight size={18} />}
                onClick={() => onNavigate('components')}
              >
                Explore Components
              </Button>
              <Button size="lg" variant="tonal" onClick={onOpenStudio}>
                Open Theme Studio
              </Button>
            </div>
            <div className="studio-row" style={{ gap: 6 }}>
              <Avatar name="Design System" size="sm" status="online" />
              <Avatar name="Material Three" size="sm" shape="squircle" />
            </div>
          </div>
        </div>

        <div className="m3-hero-visual">
          <div className="studio-row" style={{ justifyContent: 'space-between' }}>
            <div className="studio-row" style={{ gap: 10 }}>
              <ExpressiveShape
                shape="clover-4"
                size={34}
                tone="surface"
                animate
                style={{ color: 'var(--cu-surface-container-lowest)' }}
              >
                <Sparkles size={15} />
              </ExpressiveShape>
              <Typography variant="label-large" color="inherit">
                Live M3 Expressive Composition
              </Typography>
            </div>
            <LoadingIndicator size={36} contained={false} />
          </div>

          <div
            style={{
              padding: 18,
              borderRadius: 'var(--cu-radius-lg)',
              backgroundColor: 'var(--cu-surface-container-lowest)',
              color: 'var(--cu-on-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              boxShadow: 'var(--cu-shadow-md)',
            }}
          >
            <SegmentedButtonGroup
              aria-label="Hero mode"
              size="sm"
              value={heroView}
              onChange={(v) => typeof v === 'string' && setHeroView(v)}
              options={[
                { value: 'expressive', label: 'Expressive' },
                { value: 'standard', label: 'Standard' },
              ]}
            />
            <LinearProgress value={heroView === 'expressive' ? 76 : 48} variant="wavy" />
            <div className="studio-row" style={{ justifyContent: 'space-between' }}>
              <ExtendedFAB
                icon={<Plus size={18} />}
                label={createdCount > 0 ? `Create (${createdCount})` : 'Create'}
                tone="tertiary"
                onClick={() => setCreatedCount((c) => c + 1)}
              />
              <SplitButton
                label={deployTarget}
                variant="filled"
                size="md"
                onClick={() => onNavigate('templates')}
              >
                <DropdownMenuItem onSelect={() => setDeployTarget('Production')}>
                  Production
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setDeployTarget('Staging')}>
                  Staging
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onNavigate('styles')}>
                  Inspect Styles
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={onOpenStudio}>Tune Colors</DropdownMenuItem>
              </SplitButton>
            </div>
          </div>
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Typography variant="headline-small" as="h2" emphasized>
          Explore the System
        </Typography>
        <div className="m3-bento-grid">
          <button
            type="button"
            className="m3-directory-card cu-focus-ring"
            onClick={() => onNavigate('styles')}
          >
            <div
              className="m3-directory-preview"
              style={{
                backgroundColor: 'var(--cu-primary-container)',
                color: 'var(--cu-on-primary-container)',
              }}
            >
              <ExpressiveShape shape="cookie-7" size={64} tone="surface">
                <Palette size={26} />
              </ExpressiveShape>
              <Typography variant="headline-medium" emphasized color="inherit">
                Aa
              </Typography>
            </div>
            <div className="m3-directory-body">
              <Typography variant="title-large">Styles & Tokens</Typography>
              <Typography variant="body-medium" color="muted">
                Side-by-side Light/Dark preview, HCT Color roles, 30-style Typography, and
                Expressive Shapes.
              </Typography>
            </div>
          </button>

          <button
            type="button"
            className="m3-directory-card cu-focus-ring"
            onClick={() => onNavigate('components')}
          >
            <div
              className="m3-directory-preview"
              style={{
                backgroundColor: 'var(--cu-secondary-container)',
                color: 'var(--cu-on-secondary-container)',
              }}
            >
              <ExpressiveShape shape="clover-8" size={62} tone="surface">
                <Shapes size={24} />
              </ExpressiveShape>
              <Sparkles size={26} />
            </div>
            <div className="m3-directory-body">
              <Typography variant="title-large">Components Catalog</Typography>
              <Typography variant="body-medium" color="muted">
                Actions, Selection, Progress, Lists, Navigation, Avatar, Skeleton, Pickers, and
                Sheets.
              </Typography>
            </div>
          </button>

          <button
            type="button"
            className="m3-directory-card cu-focus-ring"
            onClick={() => onNavigate('templates')}
          >
            <div
              className="m3-directory-preview"
              style={{
                backgroundColor: 'var(--cu-tertiary-container)',
                color: 'var(--cu-on-tertiary-container)',
              }}
            >
              <ExpressiveShape shape="flower" size={64} tone="surface">
                <Layers size={25} />
              </ExpressiveShape>
            </div>
            <div className="m3-directory-body">
              <Typography variant="title-large">Real-World Templates</Typography>
              <Typography variant="body-medium" color="muted">
                AI Workspace Console, KPI Surfaces, and Product Landing layout powered by live
                tokens.
              </Typography>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
