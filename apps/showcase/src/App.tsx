import {
  AppBar,
  Badge,
  Button,
  ColorField,
  type ContrastLevel,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  extractSeedFromImage,
  IconButton,
  MaterialSymbol,
  type MotionScheme,
  NavigationBar,
  NavigationRail,
  type PaletteVariant,
  type RadiusScale,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  serializeCssTheme,
  serializeJsonTheme,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  Typography,
  useTheme,
} from '@chroma-ui/react';
import {
  Check,
  Code2,
  Copy,
  ImagePlus,
  Moon,
  Pause,
  Play,
  Search,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { type ChangeEvent, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette.js';
import { HomeOverview } from './components/HomeOverview.js';

const StylesGallery = lazy(() =>
  import('./components/StylesGallery.js').then((m) => ({ default: m.StylesGallery })),
);
const ComponentPlayground = lazy(() =>
  import('./components/ComponentPlayground.js').then((m) => ({ default: m.ComponentPlayground })),
);
const TemplatesPreview = lazy(() =>
  import('./components/TemplatesPreview.js').then((m) => ({ default: m.TemplatesPreview })),
);

const PRESET_COLORS = ['#4F46E5', '#0D9488', '#2563EB', '#DC2626', '#D97706', '#7C3AED'];
const REPO_URL = 'https://github.com/masmoudiyasinus-max/chroma-ui';

function GitHubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.57 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5Z" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: <MaterialSymbol name="home" size={20} /> },
  { id: 'styles', label: 'Styles', icon: <MaterialSymbol name="palette" size={20} /> },
  {
    id: 'components',
    label: 'Components',
    icon: <MaterialSymbol name="category" size={20} />,
    badge: '38',
  },
  { id: 'templates', label: 'Templates', icon: <MaterialSymbol name="layers" size={20} /> },
];

export function App() {
  const {
    seedColor,
    setSeedColor,
    resolvedMode,
    setMode,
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
  } = useTheme();
  const [section, setSection] = useState('home');
  const [studioOpen, setStudioOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('css');
  const [copied, setCopied] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    void section;
    window.scrollTo(0, 0);
  }, [section]);

  const exportedCss = serializeCssTheme(theme);
  const exportedJson = serializeJsonTheme(theme);
  const exportedReact = `import '@chroma-ui/react/styles.css';
import { ThemeProvider, ToastProvider, Button } from '@chroma-ui/react';

export function App() {
  return (
    <ThemeProvider
      defaultSeedColor="${theme.seedColor}"
      defaultMode="${resolvedMode}"
      defaultVariant="${variant}"
      defaultContrastLevel={${contrastLevel}}
      defaultRadiusScale="${radiusScale}"
      defaultMotionScheme="${motionScheme}"
    >
      <ToastProvider>
        <Button variant="filled">Launch Workspace</Button>
      </ToastProvider>
    </ThemeProvider>
  );
}`;

  const activeExportText =
    exportFormat === 'json' ? exportedJson : exportFormat === 'react' ? exportedReact : exportedCss;

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(activeExportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setExtracting(true);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        try {
          const hex = await extractSeedFromImage(img);
          setSeedColor(hex);
        } finally {
          setExtracting(false);
        }
      };
      img.onerror = () => setExtracting(false);
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="m3-shell">
      <div className="m3-rail-sticky">
        <NavigationRail
          items={NAV_ITEMS}
          activeId={section}
          onSelect={setSection}
          style={{ height: '100%' }}
          header={
            <Tooltip content="Quick Search (Ctrl+K)" side="right">
              <IconButton
                size="lg"
                variant="tonal"
                shape="square"
                aria-label="Quick Search"
                icon={<Search size={20} />}
                onClick={() => setCommandOpen(true)}
              />
            </Tooltip>
          }
          footer={
            <>
              <Tooltip content="Open Theme Studio" side="right">
                <IconButton
                  variant={studioOpen ? 'tonal' : 'outlined'}
                  aria-label="Open Theme Studio"
                  icon={<SlidersHorizontal size={18} />}
                  onClick={() => setStudioOpen(true)}
                />
              </Tooltip>
              <Tooltip
                content={pauseAnimations ? 'Resume animations' : 'Pause animations'}
                side="right"
              >
                <IconButton
                  variant={pauseAnimations ? 'tonal' : 'outlined'}
                  aria-label={pauseAnimations ? 'Resume animations' : 'Pause animations'}
                  icon={pauseAnimations ? <Play size={18} /> : <Pause size={18} />}
                  onClick={() => setPauseAnimations(!pauseAnimations)}
                />
              </Tooltip>
              <Tooltip
                content={resolvedMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                side="right"
              >
                <IconButton
                  variant="outlined"
                  aria-label={
                    resolvedMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                  }
                  icon={resolvedMode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  onClick={() => setMode(resolvedMode === 'dark' ? 'light' : 'dark')}
                />
              </Tooltip>
            </>
          }
        />
      </div>

      <div className="m3-content-col">
        <div className="m3-mobile-header">
          <AppBar
            elevated
            title="Chroma UI"
            subtitle={`Seed ${theme.seedColor} • ${variant}`}
            trailing={
              <>
                <IconButton
                  variant="outlined"
                  aria-label="Quick Search"
                  icon={<Search size={18} />}
                  onClick={() => setCommandOpen(true)}
                />
                <IconButton
                  variant="outlined"
                  aria-label="Toggle dark mode"
                  icon={resolvedMode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                  onClick={() => setMode(resolvedMode === 'dark' ? 'light' : 'dark')}
                />
                <IconButton
                  variant="tonal"
                  aria-label="Open Theme Studio"
                  icon={<SlidersHorizontal size={18} />}
                  onClick={() => setStudioOpen(true)}
                />
              </>
            }
          />
        </div>

        <main className="m3-main">
          <div className="m3-topbar">
            <div className="studio-row">
              <Typography variant="title-large" emphasized>
                {NAV_ITEMS.find((item) => item.id === section)?.label}
              </Typography>
              <Badge tone="neutral">Seed {theme.seedColor}</Badge>
              <Badge tone="neutral">HCT {theme.hct.hue}°</Badge>
              <Badge tone="success">WCAG Checked</Badge>
            </div>

            <div className="studio-row">
              <Button
                size="sm"
                variant="outlined"
                className="m3-topbar-desktop-only"
                leadingIcon={<Search size={14} />}
                onClick={() => setCommandOpen(true)}
              >
                Search (⌘K)
              </Button>
              <Button
                size="sm"
                variant="tonal"
                className="m3-topbar-desktop-only"
                leadingIcon={<SlidersHorizontal size={15} />}
                onClick={() => setStudioOpen(true)}
              >
                Theme Studio
              </Button>
              <Tooltip content="GitHub Repository">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
                  className="cu-icon-btn cu-icon-btn--outlined cu-icon-btn--sm cu-focus-ring"
                  style={{ width: 32, height: 32, borderRadius: 'var(--cu-radius-full)' }}
                >
                  <GitHubIcon />
                </a>
              </Tooltip>
              <Button
                size="sm"
                variant="filled"
                leadingIcon={<Code2 size={15} />}
                onClick={() => setExportOpen(true)}
              >
                Export Tokens
              </Button>
            </div>
          </div>

          {section === 'home' && (
            <HomeOverview onNavigate={setSection} onOpenStudio={() => setStudioOpen(true)} />
          )}
          <Suspense fallback={null}>
            {section === 'styles' && <StylesGallery />}
            {section === 'components' && <ComponentPlayground />}
            {section === 'templates' && (
              <TemplatesPreview
                onBrowseComponents={() => setSection('components')}
                onOpenStudio={() => setStudioOpen(true)}
              />
            )}
          </Suspense>
        </main>
      </div>

      <div className="m3-mobile-nav">
        <NavigationBar items={NAV_ITEMS} activeId={section} onSelect={setSection} />
      </div>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onNavigate={setSection}
        onOpenStudio={() => setStudioOpen(true)}
        onOpenExport={() => setExportOpen(true)}
      />

      <Dialog open={exportOpen} onOpenChange={setExportOpen}>
        <DialogContent style={{ width: 'min(700px, calc(100vw - 32px))' }}>
          <DialogHeader>
            <DialogTitle>Export Design Tokens & Setup</DialogTitle>
            <DialogDescription>
              Ready-to-use CSS variables, W3C JSON Design Tokens, and React ThemeProvider snippet.
            </DialogDescription>
          </DialogHeader>
          <Tabs value={exportFormat} onValueChange={setExportFormat}>
            <TabsList variant="pill">
              <TabsTrigger value="css">CSS Variables</TabsTrigger>
              <TabsTrigger value="json">W3C JSON Tokens</TabsTrigger>
              <TabsTrigger value="react">React Setup</TabsTrigger>
            </TabsList>
            <TabsContent value="css">
              <pre className="code-block">{exportedCss}</pre>
            </TabsContent>
            <TabsContent value="json">
              <pre className="code-block">{exportedJson}</pre>
            </TabsContent>
            <TabsContent value="react">
              <pre className="code-block">{exportedReact}</pre>
            </TabsContent>
          </Tabs>
          <DialogFooter>
            <Button
              variant="filled"
              leadingIcon={copied ? <Check size={16} /> : <Copy size={16} />}
              onClick={handleCopyExport}
            >
              {copied ? 'Copied' : 'Copy Code'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet open={studioOpen} onOpenChange={setStudioOpen}>
        <SheetContent side="end" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SheetHeader>
            <SheetTitle>Theme Studio</SheetTitle>
            <SheetDescription>
              Customize your HCT seed color, extract a theme from any image, or tune shape & motion.
            </SheetDescription>
          </SheetHeader>

          <div className="studio-control-group">
            <span className="studio-control-label">Mode</span>
            <div className="studio-segment">
              <Button
                size="sm"
                variant={resolvedMode === 'light' ? 'filled' : 'outlined'}
                leadingIcon={<Sun size={14} />}
                onClick={() => setMode('light')}
              >
                Light
              </Button>
              <Button
                size="sm"
                variant={resolvedMode === 'dark' ? 'filled' : 'outlined'}
                leadingIcon={<Moon size={14} />}
                onClick={() => setMode('dark')}
              >
                Dark
              </Button>
            </div>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">Brand Seed Color</span>
            <ColorField
              aria-label="Seed hex code"
              value={seedColor}
              onChange={setSeedColor}
              placeholder="#4F46E5"
            />
            <div className="studio-presets">
              {PRESET_COLORS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Use preset color ${hex}`}
                  className={`studio-preset-btn cu-focus-ring ${
                    theme.seedColor.toUpperCase() === hex ? 'studio-preset-btn--active' : ''
                  }`}
                  style={{ backgroundColor: hex }}
                  onClick={() => setSeedColor(hex)}
                />
              ))}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            <Button
              size="sm"
              variant="tonal"
              loading={extracting}
              leadingIcon={<ImagePlus size={15} />}
              onClick={() => fileInputRef.current?.click()}
            >
              Extract Seed from Image
            </Button>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">Palette Style</span>
            <div className="studio-segment">
              {(['tonal', 'vibrant', 'content', 'monochrome'] as PaletteVariant[]).map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={variant === item ? 'tonal' : 'outlined'}
                  onClick={() => setVariant(item)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">Contrast Guard</span>
            <div className="studio-segment studio-segment--3">
              {[
                { label: 'Normal', value: 0 as ContrastLevel },
                { label: 'Med', value: 0.5 as ContrastLevel },
                { label: 'High', value: 1 as ContrastLevel },
              ].map((item) => (
                <Button
                  key={item.label}
                  size="sm"
                  variant={contrastLevel === item.value ? 'tonal' : 'outlined'}
                  onClick={() => setContrastLevel(item.value)}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">Corner Geometry</span>
            <div className="studio-segment studio-segment--3">
              {(['sharp', 'modern', 'soft'] as RadiusScale[]).map((scale) => (
                <Button
                  key={scale}
                  size="sm"
                  variant={radiusScale === scale ? 'tonal' : 'outlined'}
                  onClick={() => setRadiusScale(scale)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {scale}
                </Button>
              ))}
            </div>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">Motion Scheme</span>
            <div className="studio-segment">
              {(['expressive', 'standard'] as MotionScheme[]).map((scheme) => (
                <Button
                  key={scheme}
                  size="sm"
                  variant={motionScheme === scheme ? 'tonal' : 'outlined'}
                  onClick={() => setMotionScheme(scheme)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {scheme}
                </Button>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
