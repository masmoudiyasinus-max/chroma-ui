import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { ThemeProvider } from '../theme/ThemeProvider.js';
import { Avatar } from './Avatar.js';
import { Button } from './Button.js';
import { SegmentedButtonGroup, SplitButton } from './ButtonGroup.js';
import { Carousel } from './Carousel.js';
import { Checkbox } from './Checkbox.js';
import { ColorField } from './ColorField.js';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './Dialog.js';
import { DropdownMenuItem } from './DropdownMenu.js';
import { ExpressiveShape } from './ExpressiveShape.js';
import { FABMenu } from './FAB.js';
import { List, ListItem } from './List.js';
import { DatePicker } from './Pickers.js';
import { CircularProgress, LinearProgress, LoadingIndicator } from './Progress.js';
import { RadioGroup, RadioItem } from './RadioGroup.js';
import { SearchBar } from './SearchBar.js';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from './Sheet.js';
import { Skeleton } from './Skeleton.js';
import { Slider } from './Slider.js';
import { Switch } from './Switch.js';
import { TextField } from './TextField.js';
import { ToastProvider, useToast } from './Toast.js';
import { Tooltip } from './Tooltip.js';

describe('@chroma-ui/react core components', () => {
  beforeAll(() => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    if (typeof HTMLElement !== 'undefined' && !HTMLElement.prototype.scrollTo) {
      HTMLElement.prototype.scrollTo = () => {};
    }
  });

  afterEach(() => {
    cleanup();
  });
  it('renders Button variants and applies ThemeProvider CSS tokens', () => {
    render(
      <ThemeProvider seedColor="#0D9488" mode="dark">
        <Button variant="filled">Deploy</Button>
      </ThemeProvider>,
    );

    const btn = screen.getByRole('button', { name: 'Deploy' });
    expect(btn).toBeInTheDocument();
    expect(document.documentElement.getAttribute('data-cu-mode')).toBe('dark');
    expect(document.documentElement.style.getPropertyValue('--cu-primary')).toMatch(
      /^#[0-9a-f]{6}$/i,
    );
    const themeRoot = btn.closest('.cu-theme-root') as HTMLElement | null;
    expect(themeRoot?.style.getPropertyValue('--cu-primary')).toBe(
      document.documentElement.style.getPropertyValue('--cu-primary'),
    );
  });

  it('wires accessible error states on TextField', () => {
    render(<TextField label="API Key" error="Required token" />);
    const input = screen.getByLabelText('API Key');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Required token');
  });

  it('toggles Switch state via accessible switch role', () => {
    render(<Switch label="Auto Sync" />);
    const toggle = screen.getByRole('switch', { name: 'Auto Sync' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  it('opens Dialog with accessible title and closes cleanly', () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open Modal</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Confirm Action</DialogTitle>
          <DialogDescription>This updates your workspace theme.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open Modal' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Confirm Action')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('syncs ColorField swatch picker and hex input cleanly', () => {
    let latest = '#4F46E5';
    render(<ColorField label="Brand Color" value={latest} onChange={(next) => (latest = next)} />);
    const picker = screen.getByLabelText('Brand Color picker');
    fireEvent.change(picker, { target: { value: '#0d9488' } });
    expect(latest).toBe('#0D9488');
  });

  it('cleans up document styles on unmount and supports scoped portals + default Tooltip', () => {
    const { unmount } = render(
      <ThemeProvider defaultSeedColor="invalid-color" mode="dark">
        <Tooltip content="Zero-config tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </ThemeProvider>,
    );

    expect(document.documentElement.getAttribute('data-cu-mode')).toBe('dark');
    expect(document.documentElement.style.getPropertyValue('--cu-primary')).toMatch(
      /^#[0-9a-f]{6}$/i,
    );
    unmount();
    expect(document.documentElement.style.getPropertyValue('--cu-primary')).toBe('');

    const { container } = render(
      <ThemeProvider applyToDocument={false} seedColor="#0D9488" mode="dark">
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Scoped Modal</DialogTitle>
            <DialogDescription>Portaled inside scoped ThemeProvider</DialogDescription>
          </DialogContent>
        </Dialog>
      </ThemeProvider>,
    );

    const themeRoot = container.querySelector('.cu-theme-root');
    expect(themeRoot).not.toBeNull();
    expect(themeRoot?.querySelector('[role="dialog"]')).not.toBeNull();
  });

  it('supports M3 selection, progress, search, and sheet components', () => {
    let segValue = 'day';
    let checked = false;
    let pickedDate: Date | null = null;

    render(
      <ThemeProvider>
        <Checkbox
          label="Enable M3 Expressive"
          checked={checked}
          onCheckedChange={(v) => {
            checked = Boolean(v);
          }}
        />
        <RadioGroup defaultValue="a" aria-label="Plan">
          <RadioItem value="a" label="Starter" />
          <RadioItem value="b" label="Pro" />
        </RadioGroup>
        <SegmentedButtonGroup
          aria-label="Range"
          value={segValue}
          onChange={(v) => {
            if (typeof v === 'string') segValue = v;
          }}
          options={[
            { value: 'day', label: 'Day' },
            { value: 'week', label: 'Week' },
          ]}
        />
        <LinearProgress value={64} variant="wavy" label="Sync" />
        <LoadingIndicator label="Morphing" />
        <SearchBar placeholder="Find components" />
        <DatePicker value={pickedDate} onChange={(d) => (pickedDate = d)} label="Launch Date" />
        <Sheet>
          <SheetTrigger asChild>
            <Button>Open Sheet</Button>
          </SheetTrigger>
          <SheetContent side="bottom">
            <SheetTitle>Inspector Sheet</SheetTitle>
            <SheetDescription>Mobile bottom sheet</SheetDescription>
          </SheetContent>
        </Sheet>
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole('checkbox', { name: 'Enable M3 Expressive' }));
    expect(checked).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Week' }));
    expect(segValue).toBe('week');

    expect(screen.getByRole('progressbar', { name: 'Sync' })).toHaveAttribute(
      'aria-valuenow',
      '64',
    );
    expect(screen.getByRole('status', { name: 'Morphing' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Find components')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open Sheet' }));
    expect(screen.getByText('Inspector Sheet')).toBeInTheDocument();
  });

  it('sets data-cu-motion="paused" cleanly and caps Toast stack', () => {
    function ToastHarness() {
      const { toast } = useToast();
      return <Button onClick={() => toast({ title: 'Ping' })}>Fire Toast</Button>;
    }

    render(
      <ThemeProvider defaultPauseAnimations>
        <ToastProvider>
          <ToastHarness />
        </ToastProvider>
      </ThemeProvider>,
    );

    expect(document.documentElement.getAttribute('data-cu-motion')).toBe('paused');
    const fire = screen.getByRole('button', { name: 'Fire Toast' });
    fireEvent.click(fire);
    fireEvent.click(fire);
    fireEvent.click(fire);
    fireEvent.click(fire);
    expect(screen.getAllByText('Ping').length).toBeLessThanOrEqual(3);
  });

  it('renders Avatar, ExpressiveShape, and Skeleton cleanly', () => {
    const { container } = render(
      <ThemeProvider>
        <Avatar name="Google Material" status="online" />
        <ExpressiveShape shape="clover-4" size={48} />
        <Skeleton variant="text" width="80%" />
      </ThemeProvider>,
    );
    expect(screen.getByText('GM')).toBeInTheDocument();
    expect(container.querySelector('.cu-expressive-shape svg path')).not.toBeNull();
    expect(container.querySelector('.cu-skeleton--text')).not.toBeNull();
  });

  it('renders 7-shape LoadingIndicator and strictly disjoint Linear/Circular Progress geometry', () => {
    const { container } = render(
      <ThemeProvider>
        <LoadingIndicator label="Sequential Morph" />
        <CircularProgress variant="wavy" value={55} label="Wavy Ring" />
        <LinearProgress variant="wavy" value={55} label="Wavy Linear" />
        <LinearProgress variant="flat" value={45} label="Flat Linear" />
      </ThemeProvider>,
    );
    expect(container.querySelector('.cu-loading-svg path')?.getAttribute('d')).toContain('Q');

    const wavyRing = screen.getByRole('progressbar', { name: 'Wavy Ring' });
    expect(wavyRing.querySelector('.cu-progress-circular-wavy-bar')?.getAttribute('d')).toContain(
      'L',
    );
    // CircularProgress must use a disjoint <path> arc for the track, never a closed <circle>
    expect(wavyRing.querySelector('circle.cu-progress-circular-track')).toBeNull();
    expect(wavyRing.querySelector('path.cu-progress-circular-track')?.getAttribute('d')).toContain(
      'A',
    );

    const wavyLinear = screen.getByRole('progressbar', { name: 'Wavy Linear' });
    const flatLinear = screen.getByRole('progressbar', { name: 'Flat Linear' });
    for (const bar of [wavyLinear, flatLinear]) {
      const svg = bar.querySelector('svg');
      expect(svg?.getAttribute('preserveAspectRatio')).toBeNull();
      const trackLine = bar.querySelector('line.cu-progress-wavy-track');
      const trackX1 = Number(trackLine?.getAttribute('x1'));
      const strokeW = Number(trackLine?.getAttribute('stroke-width'));
      const activeEl = bar.querySelector('.cu-progress-wavy-indicator');
      let activeEndX = 0;
      if (activeEl?.tagName.toLowerCase() === 'line') {
        activeEndX = Number(activeEl.getAttribute('x2'));
      } else {
        const d = activeEl?.getAttribute('d') ?? '';
        const nums = d.match(/[0-9]+(?:\.[0-9]+)?/g) ?? [];
        activeEndX = Number(nums[nums.length - 2] ?? 0);
      }
      expect(trackX1 - activeEndX).toBeGreaterThanOrEqual(strokeW + 3.9);
    }
  });

  it('supports M3 micro-interactions on Switch, SplitButton, FABMenu, Slider, Avatar, and Carousel', () => {
    const { container } = render(
      <ThemeProvider>
        <Switch label="M3 Thumb Icon" defaultChecked />
        <SplitButton label="Publish" onClick={() => {}} menuLabel="Publish options">
          <DropdownMenuItem onSelect={() => {}}>Schedule</DropdownMenuItem>
        </SplitButton>
        <FABMenu
          label="Quick menu"
          actions={[{ id: 'note', label: 'New note', icon: <span>+</span>, onSelect: () => {} }]}
        />
        <Slider label="Volume" defaultValue={[42]} />
        <Avatar name="Material Three" status="online" />
        <Carousel
          items={[
            { id: 'one', content: <div>Hero Slide</div> },
            { id: 'two', content: <div>Second Slide</div> },
          ]}
        />
      </ThemeProvider>,
    );

    expect(container.querySelector('.cu-switch-thumb .cu-switch-thumb-icon')).not.toBeNull();
    expect(container.querySelector('.cu-avatar-body--masked')).not.toBeNull();

    const splitTrigger = screen.getByRole('button', { name: 'Publish options' });
    expect(splitTrigger).toHaveAttribute('data-open', 'false');
    fireEvent.keyDown(splitTrigger, { key: 'Enter' });
    expect(splitTrigger).toHaveAttribute('data-open', 'true');
    expect(splitTrigger.className).toContain('cu-split-btn-trigger--open');
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(splitTrigger).toHaveAttribute('data-open', 'false');

    const fabTrigger = screen.getByRole('button', { name: 'Quick menu' });
    fireEvent.click(fabTrigger);
    expect(fabTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(fabTrigger.className).toContain('cu-fab-menu-trigger--open');
    expect(fabTrigger.querySelector('.cu-fab-menu-icon--open')).not.toBeNull();

    expect(container.querySelector('.cu-slider-seg--active')).not.toBeNull();
    expect(container.querySelector('.cu-slider-seg--inactive')).not.toBeNull();
    expect(container.querySelector('.cu-slider-stop-dot')).not.toBeNull();
    expect(container.querySelector('.cu-slider-badge')?.textContent).toBe('42');

    const slides = container.querySelectorAll('.cu-carousel-slide');
    expect(slides[0].className).toContain('cu-carousel-slide--active');
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(slides[1].className).toContain('cu-carousel-slide--active');
  });

  it('glides selection indicator bar smoothly between List items without disappearing/jumping on mount', async () => {
    function ListHarness({ selectedId }: { selectedId: string }) {
      return (
        <ThemeProvider>
          <List variant="segmented">
            <ListItem headline="First" selected={selectedId === 'a'} onClick={() => {}} />
            <ListItem headline="Second" selected={selectedId === 'b'} onClick={() => {}} />
          </List>
        </ThemeProvider>
      );
    }

    const { container, rerender } = render(<ListHarness selectedId="a" />);
    const rows = Array.from(container.querySelectorAll<HTMLLIElement>('.cu-list-row'));
    const mockLayout = (el: HTMLElement, top: number, height: number) => {
      Object.defineProperty(el, 'offsetLeft', { configurable: true, value: 0 });
      Object.defineProperty(el, 'offsetTop', { configurable: true, value: top });
      Object.defineProperty(el, 'offsetWidth', { configurable: true, value: 320 });
      Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height });
    };
    mockLayout(rows[0], 0, 56);
    mockLayout(rows[1], 59, 56);

    // Trigger initial measurement -> ready without jump animation on mount frame
    rerender(<ListHarness selectedId="b" />);
    const indicator = container.querySelector('.cu-list-indicator') as HTMLElement | null;
    expect(indicator).not.toBeNull();
    expect(indicator?.style.transform).toBe('translate3d(0px, 59px, 0)');
    expect(indicator?.className).not.toContain('cu-list-indicator--animate');

    // After first paint frame arms transitions, first click glides smoothly
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    rerender(<ListHarness selectedId="a" />);
    const moved = container.querySelector('.cu-list-indicator') as HTMLElement | null;
    expect(moved?.style.transform).toBe('translate3d(0px, 0px, 0)');
    expect(moved?.className).toContain('cu-list-indicator--animate');
  });
});
