import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ExpressiveShape,
  type ExpressiveShapeName,
  getContrastRatio,
  LinearProgress,
  LoadingIndicator,
  SegmentedButtonGroup,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ThemeProvider,
  Typography,
  useTheme,
} from '@chroma-ui/react';
import { useState } from 'react';

const TYPE_ROLES = [
  'display-large',
  'display-medium',
  'display-small',
  'headline-large',
  'headline-medium',
  'headline-small',
  'title-large',
  'title-medium',
  'title-small',
  'body-large',
  'body-medium',
  'body-small',
  'label-large',
  'label-medium',
  'label-small',
] as const;

const EXPRESSIVE_SHAPES: ExpressiveShapeName[] = [
  'circle',
  'clover-4',
  'clover-8',
  'cookie-7',
  'flower',
  'burst',
  'arch',
  'pill',
];

export function StylesGallery() {
  const {
    theme,
    resolvedMode,
    variant,
    contrastLevel,
    radiusScale,
    motionScheme,
    setMotionScheme,
    pauseAnimations,
    setPauseAnimations,
  } = useTheme();
  const [emphasized, setEmphasized] = useState(false);
  const [scopedThemeId, setScopedThemeId] = useState<'botanical' | 'sunset' | 'plum'>('botanical');
  const [springFlipped, setSpringFlipped] = useState(false);

  const SCOPED_PRESETS = {
    botanical: {
      label: 'Botanical',
      seed: '#0D9488',
      title: 'Forest Canopy',
      desc: 'Scoped emerald palette derived from album art.',
    },
    sunset: {
      label: 'Sunset',
      seed: '#D97706',
      title: 'Golden Hour',
      desc: 'Warm amber roles isolated to this card only.',
    },
    plum: {
      label: 'Plum',
      seed: '#9333EA',
      title: 'Velvet Synth',
      desc: 'Rich violet tones without mutating the app.',
    },
  } as const;
  const scopedPreset = SCOPED_PRESETS[scopedThemeId];

  const active = resolvedMode === 'dark' ? theme.dark : theme.light;

  const semanticPairs = [
    { name: 'Primary', bg: active.primary, fg: active.onPrimary },
    { name: 'Primary Container', bg: active.primaryContainer, fg: active.onPrimaryContainer },
    { name: 'Primary Fixed', bg: active.primaryFixed, fg: active.onPrimaryFixed },
    { name: 'Secondary', bg: active.secondary, fg: active.onSecondary },
    { name: 'Secondary Container', bg: active.secondaryContainer, fg: active.onSecondaryContainer },
    { name: 'Tertiary', bg: active.tertiary, fg: active.onTertiary },
    { name: 'Tertiary Container', bg: active.tertiaryContainer, fg: active.onTertiaryContainer },
    { name: 'Success', bg: active.success, fg: active.onSuccess },
    { name: 'Warning', bg: active.warning, fg: active.onWarning },
    { name: 'Error', bg: active.error, fg: active.onError },
  ];

  const surfaceLevels = [
    { name: 'Surface Lowest', bg: active.surfaceContainerLowest, fg: active.onSurface },
    { name: 'Surface Low', bg: active.surfaceContainerLow, fg: active.onSurface },
    { name: 'Surface Default', bg: active.surface, fg: active.onSurface },
    { name: 'Surface Container', bg: active.surfaceContainer, fg: active.onSurface },
    { name: 'Surface High', bg: active.surfaceContainerHigh, fg: active.onSurface },
    { name: 'Surface Highest', bg: active.surfaceContainerHighest, fg: active.onSurface },
  ];

  const shapeSteps = [
    { name: 'None', css: 'var(--cu-radius-none)', px: theme.radius.none },
    { name: 'Extra Small', css: 'var(--cu-radius-xs)', px: theme.radius.xs },
    { name: 'Small', css: 'var(--cu-radius-sm)', px: theme.radius.sm },
    { name: 'Medium', css: 'var(--cu-radius-md)', px: theme.radius.md },
    { name: 'Large', css: 'var(--cu-radius-lg)', px: theme.radius.lg },
    { name: 'Large Inc.', css: 'var(--cu-radius-lg-inc)', px: theme.radius.lgInc },
    { name: 'Extra Large', css: 'var(--cu-radius-xl)', px: theme.radius.xl },
    { name: 'XL Inc.', css: 'var(--cu-radius-xl-inc)', px: theme.radius.xlInc },
    { name: 'XXL', css: 'var(--cu-radius-xxl)', px: theme.radius.xxl },
    { name: 'Full', css: 'var(--cu-radius-full)', px: theme.radius.full },
  ];

  return (
    <Tabs defaultValue="color">
      <TabsList variant="pill">
        <TabsTrigger value="color">Color & Contrast</TabsTrigger>
        <TabsTrigger value="typography">Typography (30 Styles)</TabsTrigger>
        <TabsTrigger value="shape">Shape & Elevation</TabsTrigger>
        <TabsTrigger value="motion">Motion & States</TabsTrigger>
      </TabsList>

      <TabsContent value="color">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Side-by-Side Light & Dark Comparison</CardTitle>
              <CardDescription>
                Material Theme Builder view showing both modes simultaneously using scoped
                ThemeProviders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="studio-grid-2">
                {(['light', 'dark'] as const).map((previewMode) => (
                  <ThemeProvider
                    key={previewMode}
                    applyToDocument={false}
                    seedColor={theme.seedColor}
                    mode={previewMode}
                    variant={variant}
                    contrastLevel={contrastLevel}
                    radiusScale={radiusScale}
                    motionScheme={motionScheme}
                    pauseAnimations={pauseAnimations}
                  >
                    <div
                      style={{
                        padding: 20,
                        borderRadius: 'var(--cu-radius-lg)',
                        backgroundColor: 'var(--cu-surface)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                      }}
                    >
                      <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                        <Typography variant="title-medium" emphasized>
                          {previewMode === 'light' ? 'Light Surface' : 'Dark Surface'}
                        </Typography>
                        <Badge tone="primary">{theme.seedColor}</Badge>
                      </div>
                      <div className="studio-row">
                        <Button size="sm" variant="filled">
                          Primary
                        </Button>
                        <Button size="sm" variant="tonal">
                          Tonal
                        </Button>
                        <Button size="sm" variant="outlined">
                          Outlined
                        </Button>
                      </div>
                      <LinearProgress value={72} variant="wavy" label={`${previewMode} progress`} />
                    </div>
                  </ThemeProvider>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Semantic & Fixed Color Roles</CardTitle>
              <CardDescription>
                Generated in HCT space from {theme.seedColor} (H: {theme.hct.hue}°, C:{' '}
                {theme.hct.chroma}, T: {theme.hct.tone}).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="swatch-grid">
                {semanticPairs.map((pair) => {
                  const ratio = getContrastRatio(pair.bg, pair.fg);
                  return (
                    <div key={pair.name} className="swatch-card">
                      <div
                        className="swatch-preview"
                        style={{ backgroundColor: pair.bg, color: pair.fg }}
                      >
                        <span>{pair.name}</span>
                        <Badge tone={ratio >= 4.5 ? 'success' : 'warning'}>{ratio}:1</Badge>
                      </div>
                      <div className="swatch-meta">
                        <span>bg {pair.bg}</span>
                        <span>fg {pair.fg}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>5-Level Tonal Surface Hierarchy</CardTitle>
              <CardDescription>
                Replaces heavy shadows with subtle tonal contrast steps across containers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="swatch-grid swatch-grid--6">
                {surfaceLevels.map((surface) => (
                  <div key={surface.name} className="swatch-card">
                    <div
                      className="swatch-preview"
                      style={{ backgroundColor: surface.bg, color: surface.fg }}
                    >
                      <span>{surface.name}</span>
                    </div>
                    <div className="swatch-meta">
                      <span>{surface.bg}</span>
                      <span>{getContrastRatio(surface.bg, surface.fg)}:1</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <CardTitle>Scoped Content-Based Theme</CardTitle>
                  <CardDescription>
                    Switch media presets to re-theme only the nested card via an isolated
                    ThemeProvider.
                  </CardDescription>
                </div>
                <SegmentedButtonGroup
                  size="sm"
                  aria-label="Scoped content theme"
                  value={scopedThemeId}
                  onChange={(next) => {
                    if (next === 'botanical' || next === 'sunset' || next === 'plum') {
                      setScopedThemeId(next);
                    }
                  }}
                  options={[
                    { value: 'botanical', label: 'Botanical' },
                    { value: 'sunset', label: 'Sunset' },
                    { value: 'plum', label: 'Plum' },
                  ]}
                />
              </div>
            </CardHeader>
            <CardContent>
              <ThemeProvider
                applyToDocument={false}
                seedColor={scopedPreset.seed}
                mode={resolvedMode}
                variant={variant}
                contrastLevel={contrastLevel}
                radiusScale={radiusScale}
              >
                <div
                  style={{
                    padding: 20,
                    borderRadius: 'var(--cu-radius-lg)',
                    backgroundColor: 'var(--cu-surface-container)',
                    color: 'var(--cu-on-surface)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <ExpressiveShape shape="flower" size={52} tone="primary" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <Typography variant="title-medium" emphasized>
                        {scopedPreset.title}
                      </Typography>
                      <Typography variant="body-small" color="muted">
                        {scopedPreset.desc}
                      </Typography>
                    </div>
                  </div>
                  <div className="studio-row">
                    <Badge tone="primary">{scopedPreset.seed}</Badge>
                    <Button size="sm" variant="tonal">
                      Preview
                    </Button>
                    <Button size="sm" variant="filled">
                      Apply Local
                    </Button>
                  </div>
                </div>
              </ThemeProvider>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="typography">
        <Card variant="elevated">
          <CardHeader>
            <div className="studio-row" style={{ justifyContent: 'space-between' }}>
              <div>
                <CardTitle>M3 30-Style Type Scale</CardTitle>
                <CardDescription>
                  15 Baseline + 15 Emphasized roles across Display, Headline, Title, Body, and
                  Label.
                </CardDescription>
              </div>
              <Switch
                checked={emphasized}
                onCheckedChange={setEmphasized}
                label="Emphasized styles"
              />
            </div>
          </CardHeader>
          <CardContent>
            {TYPE_ROLES.map((role) => (
              <div key={role} className="type-row">
                <Typography variant={role} emphasized={emphasized}>
                  {role.replace('-', ' ')}
                </Typography>
                <Badge tone="neutral">{emphasized ? `${role} (emphasized)` : role}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="shape">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>M3 Expressive Shape Library</CardTitle>
              <CardDescription>
                Geometric and scalloped SVG shapes supporting custom tones, rotation, and image
                masking.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="shape-grid shape-grid--8">
                {EXPRESSIVE_SHAPES.map((shape) => (
                  <div
                    key={shape}
                    style={{
                      padding: 14,
                      borderRadius: 'var(--cu-radius-md)',
                      backgroundColor: 'var(--cu-surface-container-low)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <ExpressiveShape shape={shape} size={56} tone="primary" />
                    <Typography variant="label-medium">{shape}</Typography>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>10-Step Shape Corner Scale ({theme.radiusScale})</CardTitle>
              <CardDescription>
                From 0px sharp containers up to 48px XXL and pill-full corners.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="shape-grid shape-grid--10">
                {shapeSteps.map((step) => (
                  <div key={step.name} className="shape-tile" style={{ borderRadius: step.css }}>
                    <span>{step.name}</span>
                    <span style={{ opacity: 0.8 }}>{step.px}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Elevation Levels (0–5)</CardTitle>
              <CardDescription>
                Combines tonal surface steps with shadow z-separation for overlays and FABs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="studio-grid-3">
                {[
                  { level: 'Level 0 (0dp)', shadow: 'var(--cu-shadow-0)', bg: 'var(--cu-surface)' },
                  {
                    level: 'Level 1 (1dp)',
                    shadow: 'var(--cu-shadow-sm)',
                    bg: 'var(--cu-surface-container-low)',
                  },
                  {
                    level: 'Level 2 (3dp)',
                    shadow: 'var(--cu-shadow-md)',
                    bg: 'var(--cu-surface-container)',
                  },
                  {
                    level: 'Level 3 (6dp)',
                    shadow: 'var(--cu-shadow-lg)',
                    bg: 'var(--cu-surface-container-high)',
                  },
                  {
                    level: 'Level 4 (8dp)',
                    shadow: 'var(--cu-shadow-lg)',
                    bg: 'var(--cu-surface-container-highest)',
                  },
                  {
                    level: 'Level 5 (12dp)',
                    shadow: 'var(--cu-shadow-xl)',
                    bg: 'var(--cu-surface-container-highest)',
                  },
                ].map((item) => (
                  <div
                    key={item.level}
                    style={{
                      padding: 20,
                      borderRadius: 'var(--cu-radius-lg)',
                      backgroundColor: item.bg,
                      boxShadow: item.shadow,
                    }}
                  >
                    <Typography variant="title-small">{item.level}</Typography>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <CardTitle>Scoped Content-Based Theme</CardTitle>
                  <CardDescription>
                    Switch media presets to re-theme only the nested card via an isolated
                    ThemeProvider.
                  </CardDescription>
                </div>
                <SegmentedButtonGroup
                  size="sm"
                  aria-label="Scoped content theme"
                  value={scopedThemeId}
                  onChange={(next) => {
                    if (next === 'botanical' || next === 'sunset' || next === 'plum') {
                      setScopedThemeId(next);
                    }
                  }}
                  options={[
                    { value: 'botanical', label: 'Botanical' },
                    { value: 'sunset', label: 'Sunset' },
                    { value: 'plum', label: 'Plum' },
                  ]}
                />
              </div>
            </CardHeader>
            <CardContent>
              <ThemeProvider
                applyToDocument={false}
                seedColor={scopedPreset.seed}
                mode={resolvedMode}
                variant={variant}
                contrastLevel={contrastLevel}
                radiusScale={radiusScale}
              >
                <div
                  style={{
                    padding: 20,
                    borderRadius: 'var(--cu-radius-lg)',
                    backgroundColor: 'var(--cu-surface-container)',
                    color: 'var(--cu-on-surface)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <ExpressiveShape shape="flower" size={52} tone="primary" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <Typography variant="title-medium" emphasized>
                        {scopedPreset.title}
                      </Typography>
                      <Typography variant="body-small" color="muted">
                        {scopedPreset.desc}
                      </Typography>
                    </div>
                  </div>
                  <div className="studio-row">
                    <Badge tone="primary">{scopedPreset.seed}</Badge>
                    <Button size="sm" variant="tonal">
                      Preview
                    </Button>
                    <Button size="sm" variant="filled">
                      Apply Local
                    </Button>
                  </div>
                </div>
              </ThemeProvider>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="motion">
        <div className="studio-grid-2">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Motion Physics Scheme</CardTitle>
              <CardDescription>
                Switch between Expressive spring bounce and Standard curves, or pause animations in
                place.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <SegmentedButtonGroup
                aria-label="Motion scheme"
                value={motionScheme}
                onChange={(next) => {
                  if (next === 'expressive' || next === 'standard') {
                    setMotionScheme(next);
                  }
                }}
                options={[
                  { value: 'expressive', label: 'Expressive' },
                  { value: 'standard', label: 'Standard' },
                ]}
              />
              <Switch
                checked={pauseAnimations}
                onCheckedChange={setPauseAnimations}
                label="Pause animations"
                description="Freezes running animations at their exact current frame."
              />
              <div className="studio-row">
                <LoadingIndicator size={44} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <LinearProgress variant="wavy" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <CardTitle>Live Spring Speed Lab</CardTitle>
                  <CardDescription>
                    Compare Fast, Default, and Slow spring curves side-by-side.
                  </CardDescription>
                </div>
                <Button size="sm" variant="tonal" onClick={() => setSpringFlipped((v) => !v)}>
                  Trigger Spring
                </Button>
              </div>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Fast (140ms)', duration: 'var(--cu-duration-fast)' },
                { label: 'Default (220ms)', duration: 'var(--cu-duration-base)' },
                { label: 'Slow (360ms)', duration: 'var(--cu-duration-slow)' },
              ].map((track) => (
                <div key={track.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Typography variant="label-medium" style={{ width: 110, flexShrink: 0 }}>
                    {track.label}
                  </Typography>
                  <button
                    type="button"
                    aria-label={`Trigger ${track.label} spring`}
                    onClick={() => setSpringFlipped((v) => !v)}
                    style={{
                      position: 'relative',
                      flex: 1,
                      height: 32,
                      padding: 4,
                      border: 'none',
                      borderRadius: 'var(--cu-radius-full)',
                      backgroundColor: 'var(--cu-surface-container)',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        width: 48,
                        height: 24,
                        borderRadius: 'var(--cu-radius-full)',
                        backgroundColor: 'var(--cu-primary)',
                        transform: springFlipped
                          ? 'translateX(calc(100% + 96px))'
                          : 'translateX(0)',
                        transition: `transform ${track.duration} var(--cu-ease-spring)`,
                      }}
                    />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>State Layer Opacities</CardTitle>
              <CardDescription>
                Consistent semi-transparent overlays plus pointer-origin radial ripples on tactile
                actions.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { state: 'Hover', opacity: '8% (--cu-state-hover)' },
                { state: 'Focus', opacity: '10% (--cu-state-focus)' },
                { state: 'Pressed', opacity: '10% (--cu-state-pressed)' },
                { state: 'Dragged', opacity: '16% (--cu-state-dragged)' },
              ].map((row) => (
                <div
                  key={row.state}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 'var(--cu-radius-md)',
                    backgroundColor: 'var(--cu-surface-container)',
                  }}
                >
                  <Typography variant="label-large">{row.state}</Typography>
                  <Badge tone="primary">{row.opacity}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </TabsContent>
    </Tabs>
  );
}
