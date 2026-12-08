import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  LinearProgress,
  SegmentedButtonGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  TextField,
} from '@chroma-ui/react';
import { Activity, ArrowRight, Bot, Cpu, Layers, Send, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';

export interface TemplatesPreviewProps {
  onBrowseComponents?: () => void;
  onOpenStudio?: () => void;
}

export function TemplatesPreview({ onBrowseComponents, onOpenStudio }: TemplatesPreviewProps) {
  const [prompt, setPrompt] = useState('');
  const [stream, setStream] = useState(true);
  const [agentMode, setAgentMode] = useState('architect');
  const [windowRange, setWindowRange] = useState('30d');
  const [lastDispatch, setLastDispatch] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="studio-row" style={{ justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>
              Template 1 — AI Workspace & Analytics Dashboard
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: '0.875rem',
                color: 'var(--cu-on-surface-variant)',
              }}
            >
              Shows surface elevation, KPI cards, wavy progress, segmented controls, and prompt bar
              reacting live to your theme.
            </p>
          </div>
          <SegmentedButtonGroup
            size="sm"
            aria-label="Timeframe"
            value={windowRange}
            onChange={(v) => typeof v === 'string' && setWindowRange(v)}
            options={[
              { value: '7d', label: '7d' },
              { value: '30d', label: '30d' },
              { value: '90d', label: '90d' },
            ]}
          />
        </div>

        <div className="studio-grid-3">
          <Card variant="filled" interactive>
            <CardHeader style={{ paddingBottom: 20 }}>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <Badge tone="success">Healthy</Badge>
                <Activity size={16} />
              </div>
              <CardTitle style={{ fontSize: '1.5rem', marginTop: 8 }}>99.94%</CardTitle>
              <CardDescription>API Gateway Uptime ({windowRange})</CardDescription>
              <div style={{ marginTop: 8 }}>
                <LinearProgress value={94} variant="wavy" label="Uptime" />
              </div>
            </CardHeader>
          </Card>

          <Card variant="filled" interactive>
            <CardHeader style={{ paddingBottom: 20 }}>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <Badge tone="primary">+18.4%</Badge>
                <Cpu size={16} />
              </div>
              <CardTitle style={{ fontSize: '1.5rem', marginTop: 8 }}>1.42M</CardTitle>
              <CardDescription>Tokens Processed ({windowRange})</CardDescription>
              <div style={{ marginTop: 8 }}>
                <LinearProgress value={72} label="Quota" />
              </div>
            </CardHeader>
          </Card>

          <Card variant="filled" interactive>
            <CardHeader style={{ paddingBottom: 20 }}>
              <div className="studio-row" style={{ justifyContent: 'space-between' }}>
                <Badge tone="tertiary">240ms</Badge>
                <Zap size={16} />
              </div>
              <CardTitle style={{ fontSize: '1.5rem', marginTop: 8 }}>P95 Latency</CardTitle>
              <CardDescription>Edge Inference Response</CardDescription>
              <div style={{ marginTop: 8 }}>
                <LinearProgress value={38} label="Latency budget" />
              </div>
            </CardHeader>
          </Card>
        </div>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bot size={18} /> Assistant Command Console
            </CardTitle>
            <CardDescription>
              Configure execution profile and dispatch a workflow prompt.
            </CardDescription>
          </CardHeader>
          <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="studio-grid-2">
              <div className="cu-field">
                <span className="cu-field-label">Agent Profile</span>
                <Select value={agentMode} onValueChange={setAgentMode}>
                  <SelectTrigger aria-label="Select agent profile">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="architect">System Architect</SelectItem>
                    <SelectItem value="reviewer">Security & QA Reviewer</SelectItem>
                    <SelectItem value="analyst">Data Analyst</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 6 }}>
                <Switch
                  checked={stream}
                  onCheckedChange={setStream}
                  label="Stream responses live"
                  description="Progressive token rendering"
                />
              </div>
            </div>

            <div className="studio-row" style={{ alignItems: 'flex-end' }}>
              <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                <TextField
                  label="Task Prompt"
                  placeholder="Ask the agent to audit tokens or scaffold a dashboard module..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>
              <Button
                variant="filled"
                size="md"
                trailingIcon={<Send size={15} />}
                onClick={() => {
                  setLastDispatch(`${agentMode}: ${prompt || 'Diagnostic audit started'}`);
                  setPrompt('');
                }}
              >
                Run Task
              </Button>
            </div>

            {lastDispatch && (
              <Alert tone="info" title="Active Task">
                {lastDispatch}
              </Alert>
            )}
          </CardContent>
        </Card>
      </section>

      <Card variant="elevated">
        <CardHeader>
          <div className="studio-row" style={{ justifyContent: 'space-between' }}>
            <Badge tone="secondary">Template 2 — Landing & Product Page</Badge>
          </div>
          <CardTitle style={{ fontSize: '1.65rem', marginTop: 10, letterSpacing: '-0.03em' }}>
            Build cohesive web products from a single perceptual color seed.
          </CardTitle>
          <CardDescription style={{ fontSize: '0.98rem', maxWidth: 660 }}>
            Chroma UI unifies dynamic HCT palettes, accessible interactive primitives, and
            zero-runtime CSS tokens so your dashboards, AI tools, and marketing pages share one
            crisp identity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="studio-grid-3" style={{ marginTop: 8 }}>
            <Card variant="filled">
              <CardHeader style={{ paddingBottom: 20 }}>
                <Layers size={18} />
                <CardTitle>Layered Surfaces</CardTitle>
                <CardDescription>
                  5 tonal container levels for effortless hierarchy.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card variant="filled">
              <CardHeader style={{ paddingBottom: 20 }}>
                <ShieldCheck size={18} />
                <CardTitle>Guaranteed Contrast</CardTitle>
                <CardDescription>
                  WCAG AA & AAA text contrast calculated automatically.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card variant="filled">
              <CardHeader style={{ paddingBottom: 20 }}>
                <Zap size={18} />
                <CardTitle>Portable CSS</CardTitle>
                <CardDescription>
                  Export clean CSS variables for any React or web app.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </CardContent>
        <CardFooter style={{ justifyContent: 'flex-start' }}>
          <Button
            variant="filled"
            size="lg"
            trailingIcon={<ArrowRight size={17} />}
            onClick={onOpenStudio}
          >
            Open Theme Studio
          </Button>
          <Button variant="tonal" size="lg" onClick={onBrowseComponents}>
            Browse Components
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
