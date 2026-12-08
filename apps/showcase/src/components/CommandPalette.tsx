import {
  Badge,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  List,
  ListItem,
  TextField,
  useTheme,
} from '@chroma-ui/react';
import {
  Code2,
  Home,
  Layers,
  Moon,
  Palette,
  Pause,
  Play,
  Search,
  Shapes,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (section: string) => void;
  onOpenStudio: () => void;
  onOpenExport: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
  onOpenStudio,
  onOpenExport,
}: CommandPaletteProps) {
  const { resolvedMode, setMode, pauseAnimations, setPauseAnimations } = useTheme();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-home',
        label: 'Go to Home Overview',
        category: 'Navigate',
        keywords: 'home hero start overview',
        icon: <Home size={17} />,
        run: () => onNavigate('home'),
      },
      {
        id: 'nav-styles',
        label: 'Go to Styles & Tokens',
        category: 'Navigate',
        keywords: 'styles color typography shape elevation motion fixed',
        icon: <Palette size={17} />,
        run: () => onNavigate('styles'),
      },
      {
        id: 'nav-components',
        label: 'Go to Components Catalog (38)',
        category: 'Navigate',
        keywords: 'components buttons fab slider datepicker sheet avatar',
        icon: <Shapes size={17} />,
        run: () => onNavigate('components'),
      },
      {
        id: 'nav-templates',
        label: 'Go to Real-World Templates',
        category: 'Navigate',
        keywords: 'templates dashboard landing ai workspace',
        icon: <Layers size={17} />,
        run: () => onNavigate('templates'),
      },
      {
        id: 'act-studio',
        label: 'Open Theme Studio',
        category: 'Theme',
        keywords: 'theme studio seed color image extract palette',
        icon: <SlidersHorizontal size={17} />,
        run: () => onOpenStudio(),
      },
      {
        id: 'act-mode',
        label: resolvedMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        category: 'Theme',
        keywords: 'dark light theme mode',
        icon: resolvedMode === 'dark' ? <Sun size={17} /> : <Moon size={17} />,
        run: () => setMode(resolvedMode === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'act-motion',
        label: pauseAnimations ? 'Resume Animations' : 'Pause Animations',
        category: 'Motion',
        keywords: 'pause resume animations motion freeze',
        icon: pauseAnimations ? <Play size={17} /> : <Pause size={17} />,
        run: () => setPauseAnimations(!pauseAnimations),
      },
      {
        id: 'act-export',
        label: 'Export CSS / JSON Tokens',
        category: 'Code',
        keywords: 'export css json code tokens react',
        icon: <Code2 size={17} />,
        run: () => onOpenExport(),
      },
    ],
    [
      onNavigate,
      onOpenStudio,
      onOpenExport,
      resolvedMode,
      setMode,
      pauseAnimations,
      setPauseAnimations,
    ],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q),
    );
  }, [commands, query]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setQuery('');
      }}
    >
      <DialogContent style={{ width: 'min(560px, calc(100vw - 32px))' }}>
        <DialogHeader>
          <DialogTitle>Quick Command Search</DialogTitle>
          <DialogDescription>
            Jump to sections, tune theme settings, or export tokens (Ctrl+K / ⌘K).
          </DialogDescription>
        </DialogHeader>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TextField
            autoFocus
            aria-label="Command search"
            placeholder="Type a section, component, or action..."
            leadingIcon={<Search size={16} />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <List variant="segmented" style={{ maxHeight: 320, overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <ListItem
                headline="No matching commands"
                supportingText="Try 'styles', 'dark', or 'export'."
              />
            ) : (
              filtered.map((cmd) => (
                <ListItem
                  key={cmd.id}
                  leading={cmd.icon}
                  headline={cmd.label}
                  trailing={<Badge tone="neutral">{cmd.category}</Badge>}
                  onClick={() => {
                    onOpenChange(false);
                    setQuery('');
                    cmd.run();
                  }}
                />
              ))
            )}
          </List>
        </div>
      </DialogContent>
    </Dialog>
  );
}
