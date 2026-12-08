import {
  Alert,
  AppBar,
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  Checkbox,
  type CheckedState,
  Chip,
  CircularProgress,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Divider,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  ExpressiveShape,
  ExtendedFAB,
  FAB,
  FABMenu,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  LoadingIndicator,
  MaterialSymbol,
  NavigationBar,
  NavigationDrawer,
  NavigationRail,
  RadioGroup,
  RadioItem,
  SearchBar,
  SegmentedButtonGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Slider,
  SplitButton,
  Switch,
  TextArea,
  TextField,
  TimePicker,
  Toolbar,
  Tooltip,
  useTheme,
  useToast,
} from '@chroma-ui/react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bell,
  Check,
  Copy,
  FileText,
  Folder,
  Inbox,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useState } from 'react';

type Category =
  | 'all'
  | 'actions'
  | 'selection'
  | 'progress'
  | 'containment'
  | 'navigation'
  | 'inputs'
  | 'overlays';

const CATEGORIES: Array<{ id: Category; label: string }> = [
  { id: 'all', label: 'All (38)' },
  { id: 'actions', label: 'Actions' },
  { id: 'selection', label: 'Selection' },
  { id: 'progress', label: 'Loading & Progress' },
  { id: 'containment', label: 'Containment' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'inputs', label: 'Inputs & Pickers' },
  { id: 'overlays', label: 'Sheets & Overlays' },
];

function CopySnippetButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      size="xs"
      variant="ghost"
      leadingIcon={copied ? <Check size={13} /> : <Copy size={13} />}
      onClick={() => {
        navigator.clipboard?.writeText(code).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
    >
      {copied ? 'Copied' : 'Copy JSX'}
    </Button>
  );
}

export function ComponentPlayground() {
  const { toast } = useToast();
  const { setSeedColor, setMode, setVariant, setContrastLevel, setRadiusScale, theme } = useTheme();
  const [category, setCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Actions state (single continuous state — no auto-resetting timers or spam)
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [pressedToggle, setPressedToggle] = useState(false);
  const [notifActive, setNotifActive] = useState(false);
  const [groupAlign, setGroupAlign] = useState<'left' | 'center' | 'right'>('left');
  const [publishMode, setPublishMode] = useState('Publish');
  const [segMode, setSegMode] = useState('grid');
  const [toolbarSelected, setToolbarSelected] = useState<string[]>(['inbox']);
  const [composeActive, setComposeActive] = useState(false);
  const [quickCreated, setQuickCreated] = useState('New Item');

  // Selection state
  const [checkedA, setCheckedA] = useState<CheckedState>(true);
  const [checkedInd, setCheckedInd] = useState<CheckedState>('indeterminate');
  const [radioPlan, setRadioPlan] = useState('pro');
  const [autoSave, setAutoSave] = useState(true);
  const [sliderVal, setSliderVal] = useState([65]);
  const [rangeVal, setRangeVal] = useState([25, 75]);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Design Tokens', 'HCT Engine']);
  const [availableTags, setAvailableTags] = useState<string[]>([
    'Design Tokens',
    'HCT Engine',
    'Radix A11y',
    'M3 Expressive',
  ]);

  // Containment & Navigation state
  const [selectedListId, setSelectedListId] = useState('inbox');
  const [demoNavId, setDemoNavId] = useState('home');

  // Inputs & Pickers state
  const [email, setEmail] = useState('');
  const [model, setModel] = useState('pro');
  const [pickedDate, setPickedDate] = useState<Date | null>(new Date());
  const [pickedTime, setPickedTime] = useState('14:30');
  const [publishedVersion, setPublishedVersion] = useState<string | null>(null);

  const matches = (cat: Category, keywords: string) => {
    if (category !== 'all' && category !== cat) return false;
    if (!searchQuery.trim()) return true;
    return keywords.toLowerCase().includes(searchQuery.toLowerCase());
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const removeTag = (tag: string) => {
    setAvailableTags((prev) => prev.filter((item) => item !== tag));
    setSelectedTags((prev) => prev.filter((item) => item !== tag));
  };

  const toggleToolbarItem = (id: string) => {
    setToolbarSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ maxWidth: 460, width: '100%' }}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Filter components (FAB, Slider, Sheet)..."
            shortcutHint="⌘K"
            suggestions={[
              { id: 'fab', label: 'FAB', category: 'Actions' },
              { id: 'slider', label: 'Slider', category: 'Selection' },
              { id: 'wavy', label: 'Wavy', category: 'Progress' },
              { id: 'datepicker', label: 'DatePicker', category: 'Pickers' },
              { id: 'sheet', label: 'Sheet', category: 'Sheets' },
            ]}
            onSelectSuggestion={(s) => setSearchQuery(s.label)}
          />
        </div>
        <div className="studio-row">
          {CATEGORIES.map((item) => (
            <Chip
              key={item.id}
              selected={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="studio-grid-2">
        {matches(
          'actions',
          'button elevated filled tonal outlined ghost danger toggle icon loading',
        ) && (
          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <CardTitle>Common & Toggle Buttons (XS–XL)</CardTitle>
                <CopySnippetButton
                  code={`<Button variant="filled" leadingIcon={<Sparkles size={16} />}>Primary Action</Button>`}
                />
              </div>
              <CardDescription>
                Elevated, Filled, Tonal, Outlined, Ghost, Danger + pointer ripples and
                shape-morphing states.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="studio-row">
                <Button variant="filled" leadingIcon={<Sparkles size={16} />} loading={loadingBtn}>
                  {loadingBtn ? 'Loading...' : 'Primary Action'}
                </Button>
                <Button variant="elevated">Elevated</Button>
                <Button variant="tonal" leadingIcon={<Plus size={16} />}>
                  Tonal
                </Button>
                <Button variant="outlined">Outlined</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger" leadingIcon={<Trash2 size={15} />}>
                  Delete
                </Button>
              </div>
              <div className="studio-row">
                <Button size="xs" variant="filled">
                  XS
                </Button>
                <Button size="sm" variant="tonal">
                  Small
                </Button>
                <Button size="md" variant="outlined">
                  Medium
                </Button>
                <Button size="lg" variant="filled">
                  Large
                </Button>
                <Button
                  size="md"
                  variant="outlined"
                  shape="round"
                  pressed={pressedToggle}
                  leadingIcon={<Star size={16} />}
                  onClick={() => setPressedToggle((v) => !v)}
                >
                  {pressedToggle ? 'Starred' : 'Toggle Morph'}
                </Button>
                <Tooltip content="Toggle notification state">
                  <IconButton
                    aria-label="Notifications"
                    variant="tonal"
                    pressed={notifActive}
                    icon={<Bell size={18} />}
                    onClick={() => setNotifActive((v) => !v)}
                  />
                </Tooltip>
                <Tooltip content="Preferences">
                  <IconButton
                    aria-label="Settings"
                    variant="outlined"
                    icon={<Settings size={18} />}
                  />
                </Tooltip>
              </div>
              <Switch
                checked={loadingBtn}
                onCheckedChange={setLoadingBtn}
                label="Hold Primary button in loading state"
                description="Use Pause animations in the left rail to freeze the spinner in place."
              />
            </CardContent>
          </Card>
        )}

        {matches('actions', 'button group segmented split fab extended toolbar') && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>M3 Expressive Actions: Groups, Split, FAB & Toolbar</CardTitle>
              <CardDescription>
                Connected button groups, segmented controls, split button, FAB menu, and floating
                toolbar.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="studio-row">
                <ButtonGroup variant="connected">
                  <Button
                    variant="tonal"
                    pressed={groupAlign === 'left'}
                    leadingIcon={<AlignLeft size={15} />}
                    onClick={() => setGroupAlign('left')}
                  >
                    Left
                  </Button>
                  <Button
                    variant="tonal"
                    pressed={groupAlign === 'center'}
                    leadingIcon={<AlignCenter size={15} />}
                    onClick={() => setGroupAlign('center')}
                  >
                    Center
                  </Button>
                  <Button
                    variant="tonal"
                    pressed={groupAlign === 'right'}
                    leadingIcon={<AlignRight size={15} />}
                    onClick={() => setGroupAlign('right')}
                  >
                    Right
                  </Button>
                </ButtonGroup>

                <SplitButton label={publishMode} leadingIcon={<Upload size={15} />}>
                  <DropdownMenuItem onSelect={() => setPublishMode('Publish')}>
                    Publish
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setPublishMode('Save Draft')}>
                    Save Draft
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setPublishMode('Schedule')}>
                    Schedule Release
                  </DropdownMenuItem>
                </SplitButton>
              </div>

              <SegmentedButtonGroup
                aria-label="View layout"
                value={segMode}
                onChange={(v) => typeof v === 'string' && setSegMode(v)}
                options={[
                  { value: 'list', label: 'List' },
                  { value: 'grid', label: 'Grid' },
                  { value: 'board', label: 'Board' },
                ]}
              />

              <div
                className="studio-row"
                style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}
              >
                <Toolbar
                  variant="floating"
                  tone="vibrant"
                  fab={
                    <FAB
                      size="md"
                      tone={composeActive ? 'primary' : 'tertiary'}
                      aria-label="Compose"
                      aria-pressed={composeActive}
                      icon={<Pencil size={20} />}
                      onClick={() => setComposeActive((v) => !v)}
                    />
                  }
                >
                  <IconButton
                    aria-label="Inbox"
                    pressed={toolbarSelected.includes('inbox')}
                    icon={<Inbox size={18} />}
                    onClick={() => toggleToolbarItem('inbox')}
                  />
                  <IconButton
                    aria-label="Share"
                    pressed={toolbarSelected.includes('share')}
                    icon={<Share2 size={18} />}
                    onClick={() => toggleToolbarItem('share')}
                  />
                  <IconButton
                    aria-label="Send"
                    pressed={toolbarSelected.includes('send')}
                    icon={<Send size={18} />}
                    onClick={() => toggleToolbarItem('send')}
                  />
                </Toolbar>

                <div className="studio-row">
                  <ExtendedFAB
                    icon={<Plus size={18} />}
                    label={quickCreated}
                    onClick={() => setQuickCreated('New Item')}
                  />
                  <FABMenu
                    actions={[
                      {
                        id: 'note',
                        label: 'New Note',
                        icon: <FileText size={16} />,
                        onSelect: () => setQuickCreated('New Note'),
                      },
                      {
                        id: 'folder',
                        label: 'New Folder',
                        icon: <Folder size={16} />,
                        onSelect: () => setQuickCreated('New Folder'),
                      },
                    ]}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {matches('selection', 'checkbox radio switch slider chips badge') && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Selection Controls (Checkbox, Radio, Switch, Slider)</CardTitle>
              <CardDescription>
                Full Radix keyboard accessibility with indeterminate checkboxes, discrete ticks, and
                range sliders.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="studio-grid-2">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Checkbox
                    checked={checkedA}
                    onCheckedChange={setCheckedA}
                    label="Dynamic HCT palettes"
                    description="Auto-generate 26+ color roles"
                  />
                  <Checkbox
                    checked={checkedInd}
                    onCheckedChange={(v) => setCheckedInd(v === true)}
                    label="Indeterminate selection"
                  />
                  <Switch
                    checked={autoSave}
                    onCheckedChange={setAutoSave}
                    label="Auto-sync tokens"
                  />
                </div>

                <RadioGroup
                  value={radioPlan}
                  onValueChange={setRadioPlan}
                  aria-label="Workspace tier"
                >
                  <RadioItem value="starter" label="Starter" description="Personal websites" />
                  <RadioItem value="pro" label="Pro" description="Dashboards & AI tools" />
                  <RadioItem value="team" label="Team" description="Shared design system" />
                </RadioGroup>
              </div>

              <Slider
                label="Discrete Opacity"
                value={sliderVal}
                onValueChange={setSliderVal}
                step={10}
                showTicks
                showValue
              />
              <Slider
                label="Contrast Range"
                value={rangeVal}
                onValueChange={setRangeVal}
                showValue
              />

              <div className="studio-row">
                {availableTags.map((tag) => (
                  <Chip
                    key={tag}
                    selected={selectedTags.includes(tag)}
                    onClick={() => toggleTag(tag)}
                    onRemove={() => removeTag(tag)}
                  >
                    {tag}
                  </Chip>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {matches(
          'progress',
          'progress linear circular wavy loading indicator badge alert skeleton',
        ) && (
          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <CardTitle>Loading, Progress, Skeleton & Alerts</CardTitle>
                <CopySnippetButton code={`<LinearProgress variant="wavy" value={65} />`} />
              </div>
              <CardDescription>
                M3 Expressive morphing LoadingIndicator, wavy waveform track, circular ring, shimmer
                skeleton, and banners.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="studio-row" style={{ gap: 18 }}>
                <LoadingIndicator size={48} />
                <LoadingIndicator size={48} contained={false} />
                <CircularProgress variant="wavy" value={sliderVal[0]} size={48} />
                <CircularProgress size={40} />
                <div className="studio-row">
                  <Badge tone="primary">Primary</Badge>
                  <Badge tone="success">Passing AA</Badge>
                  <Badge tone="warning">Review</Badge>
                  <Badge tone="error">Blocked</Badge>
                </div>
              </div>
              <LinearProgress value={sliderVal[0]} label="Flat progress" />
              <LinearProgress
                variant="wavy"
                value={sliderVal[0]}
                label="Wavy determinate progress"
              />
              <LinearProgress variant="wavy" label="Wavy indeterminate progress" />
              <div className="studio-row" style={{ gap: 12 }}>
                <Skeleton variant="circle" width={40} height={40} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="text" width="90%" />
                </div>
              </div>
              <Alert tone="info" title="Continuous Pause-in-Place">
                Toggling Pause animations freezes every loading indicator, ripple, shimmer, and
                progress track at its exact current frame.
              </Alert>
            </CardContent>
          </Card>
        )}

        {matches('containment', 'list segmented divider carousel card avatar expressive shape') && (
          <Card variant="elevated">
            <CardHeader>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <CardTitle>Containment: Avatar, Shapes, Lists & Carousel</CardTitle>
                <CopySnippetButton
                  code={`<List variant="segmented"><ListItem headline="Item" /></List>`}
                />
              </div>
              <CardDescription>
                Avatars with status dots, M3 Expressive shapes, segmented lists, dividers, and
                snap-scroll carousel.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <div className="studio-row">
                  <Avatar name="Google Design" size="sm" status="online" />
                  <Avatar name="Chroma UI" size="md" status="busy" />
                  <Avatar name="M3 Expressive" size="lg" shape="squircle" status="offline" />
                </div>
                <div className="studio-row">
                  <ExpressiveShape shape="clover-4" size={38} tone="primary" />
                  <ExpressiveShape shape="cookie-7" size={38} tone="secondary" />
                  <ExpressiveShape shape="flower" size={38} tone="tertiary" />
                </div>
              </div>
              <List variant="segmented">
                {[
                  {
                    id: 'inbox',
                    title: 'Design System Updates',
                    sub: '38 M3 components synced',
                    badge: 'New',
                  },
                  {
                    id: 'tokens',
                    title: 'HCT Token Pipeline',
                    sub: 'WCAG AA contrast enforced',
                    badge: 'AA',
                  },
                  {
                    id: 'docs',
                    title: 'Component Guidelines',
                    sub: 'Accessibility & keyboard specs',
                  },
                ].map((row) => (
                  <ListItem
                    key={row.id}
                    selected={selectedListId === row.id}
                    leading={<Inbox size={18} />}
                    headline={row.title}
                    supportingText={row.sub}
                    trailing={row.badge ? <Badge tone="primary">{row.badge}</Badge> : undefined}
                    onClick={() => setSelectedListId(row.id)}
                  />
                ))}
              </List>

              <Divider label="Carousel" />

              <Carousel
                items={[
                  {
                    id: 'c1',
                    content: (
                      <Card variant="filled">
                        <CardHeader style={{ paddingBottom: 20 }}>
                          <Badge tone="primary">Card 01</Badge>
                          <CardTitle>Dynamic HCT</CardTitle>
                          <CardDescription>26+ semantic color roles from 1 seed.</CardDescription>
                        </CardHeader>
                      </Card>
                    ),
                  },
                  {
                    id: 'c2',
                    content: (
                      <Card variant="filled">
                        <CardHeader style={{ paddingBottom: 20 }}>
                          <Badge tone="secondary">Card 02</Badge>
                          <CardTitle>Shape Morphing</CardTitle>
                          <CardDescription>
                            10 corner tokens + expressive press states.
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    ),
                  },
                  {
                    id: 'c3',
                    content: (
                      <Card variant="filled">
                        <CardHeader style={{ paddingBottom: 20 }}>
                          <Badge tone="tertiary">Card 03</Badge>
                          <CardTitle>Radix A11y</CardTitle>
                          <CardDescription>Focus trapping & full keyboard support.</CardDescription>
                        </CardHeader>
                      </Card>
                    ),
                  },
                ]}
              />
            </CardContent>
          </Card>
        )}

        {matches('navigation', 'app bar navigation rail bar drawer tabs') && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Navigation: AppBar, Bar, Rail & Drawer</CardTitle>
              <CardDescription>
                Adaptive M3 navigation patterns synced to one active destination state.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <AppBar
                elevated
                title="Workspace"
                subtitle={`Active: ${demoNavId}`}
                leading={
                  <IconButton
                    aria-label="Menu"
                    icon={<Menu size={18} />}
                    onClick={() => setDemoNavId('home')}
                  />
                }
                trailing={
                  <IconButton
                    aria-label="Search"
                    icon={<Search size={18} />}
                    onClick={() => setDemoNavId('explore')}
                  />
                }
              />
              <NavigationBar
                activeId={demoNavId}
                onSelect={setDemoNavId}
                items={[
                  { id: 'home', label: 'Home', icon: <MaterialSymbol name="home" size={20} /> },
                  {
                    id: 'explore',
                    label: 'Explore',
                    icon: <MaterialSymbol name="explore" size={20} />,
                    badge: 3,
                  },
                  { id: 'inbox', label: 'Inbox', icon: <MaterialSymbol name="inbox" size={20} /> },
                ]}
              />
              <div className="studio-row" style={{ alignItems: 'stretch' }}>
                <NavigationRail
                  activeId={demoNavId}
                  onSelect={setDemoNavId}
                  items={[
                    { id: 'home', label: 'Home', icon: <MaterialSymbol name="home" size={20} /> },
                    {
                      id: 'explore',
                      label: 'Explore',
                      icon: <MaterialSymbol name="explore" size={20} />,
                    },
                    {
                      id: 'inbox',
                      label: 'Inbox',
                      icon: <MaterialSymbol name="inbox" size={20} />,
                    },
                  ]}
                />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <NavigationDrawer
                    title="Sections"
                    activeId={demoNavId}
                    onSelect={setDemoNavId}
                    items={[
                      { id: 'home', label: 'Home', icon: <MaterialSymbol name="home" size={20} /> },
                      {
                        id: 'explore',
                        label: 'Explore',
                        icon: <MaterialSymbol name="explore" size={20} />,
                        badge: '12',
                      },
                      {
                        id: 'inbox',
                        label: 'Inbox',
                        icon: <MaterialSymbol name="inbox" size={20} />,
                      },
                    ]}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {matches('inputs', 'text field area select date time picker search') && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Inputs, Select & Date/Time Pickers</CardTitle>
              <CardDescription>
                Accessible labels, inline validation, Radix Select, Calendar DatePicker, and
                TimePicker.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <TextField
                label="Notification Email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={
                  email.length > 0 && !email.includes('@')
                    ? 'Enter a valid email address.'
                    : undefined
                }
                hint="Used only for deployment status alerts."
              />
              <div className="studio-grid-2">
                <DatePicker label="Release Date" value={pickedDate} onChange={setPickedDate} />
                <TimePicker label="Deploy Window" value={pickedTime} onChange={setPickedTime} />
              </div>
              <div className="cu-field">
                <span className="cu-field-label">Model Tier</span>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger aria-label="Select model tier">
                    <SelectValue placeholder="Choose a tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flash">Flash — Low Latency</SelectItem>
                    <SelectItem value="pro">Pro — Balanced Reasoning</SelectItem>
                    <SelectItem value="ultra">Ultra — Deep Architecture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <TextArea
                label="System Prompt"
                placeholder="Describe assistant behavior..."
                rows={2}
              />
            </CardContent>
          </Card>
        )}

        {matches('overlays', 'dialog modal sheet bottom side dropdown menu toast tooltip') && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Sheets, Dialogs, Menus & Toasts</CardTitle>
              <CardDescription>
                Bottom Sheet, Side Sheet, Modal Dialog, DropdownMenu, and Toast notifications.
              </CardDescription>
            </CardHeader>
            <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {publishedVersion && (
                <Alert tone="success" title="Published">
                  Version {publishedVersion} active with seed {theme.seedColor}.
                </Alert>
              )}
              <div className="studio-row">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="filled">Open Modal Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Publish Design Tokens</DialogTitle>
                      <DialogDescription>
                        This bundles your current HCT palette and exports versioned CSS variables.
                      </DialogDescription>
                    </DialogHeader>
                    <Alert tone="success" title="All checks passed">
                      Contrast, focus rings, and keyboard navigation verified.
                    </Alert>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="ghost">Cancel</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button variant="filled" onClick={() => setPublishedVersion('0.2.0')}>
                          Confirm Publish
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="tonal">Bottom Sheet</Button>
                  </SheetTrigger>
                  <SheetContent side="bottom">
                    <SheetHeader>
                      <SheetTitle>Quick Share Sheet</SheetTitle>
                      <SheetDescription>
                        Mobile-friendly modal bottom sheet with drag handle.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="studio-row">
                      <Badge tone="primary">Seed {theme.seedColor}</Badge>
                      <Badge tone="neutral">Mode {theme.variant}</Badge>
                    </div>
                  </SheetContent>
                </Sheet>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outlined">Side Sheet</Button>
                  </SheetTrigger>
                  <SheetContent side="end">
                    <SheetHeader>
                      <SheetTitle>Component Inspector</SheetTitle>
                      <SheetDescription>
                        Docked/modal side sheet for contextual properties and settings.
                      </SheetDescription>
                    </SheetHeader>
                    <Alert tone="info" title="Active Seed">
                      Currently previewing {theme.seedColor} ({theme.variant}).
                    </Alert>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="studio-row">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outlined" trailingIcon={<MoreHorizontal size={16} />}>
                      Actions Menu
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuLabel>Workspace</DropdownMenuLabel>
                    <DropdownMenuItem
                      shortcut="⌘E"
                      onSelect={() => {
                        navigator.clipboard
                          ?.writeText(JSON.stringify(theme, null, 2))
                          .catch(() => {});
                      }}
                    >
                      Copy Theme JSON
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      danger
                      shortcut="⌫"
                      onSelect={() => {
                        setSeedColor('#4F46E5');
                        setMode('light');
                        setVariant('tonal');
                        setContrastLevel(0);
                        setRadiusScale('modern');
                        setPublishedVersion(null);
                      }}
                    >
                      Reset Tokens
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  variant="tonal"
                  onClick={() =>
                    toast({
                      title: 'Preview Toast',
                      description: `Selected model tier: ${model.toUpperCase()}`,
                    })
                  }
                >
                  Trigger Toast
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <Badge tone="neutral">Powered by Radix UI Primitives</Badge>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
