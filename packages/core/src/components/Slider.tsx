import { Slider as RadixSlider } from 'radix-ui';
import { useMemo, useState } from 'react';
import { cn } from './cn.js';

export interface SliderProps {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showTicks?: boolean;
  showValue?: boolean;
  centered?: boolean;
  label?: string;
  className?: string;
  'aria-label'?: string;
}

interface TrackSegment {
  key: string;
  fromPct: number;
  toPct: number;
  active: boolean;
}

export function Slider({
  value,
  defaultValue = [50],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showTicks = false,
  showValue = false,
  centered = false,
  label,
  className,
  'aria-label': ariaLabel,
}: SliderProps) {
  const [internalValue, setInternalValue] = useState<number[]>(defaultValue);
  const displayValues = value ?? internalValue;
  const thumbCount = displayValues.length;

  const pcts = useMemo(() => {
    const span = Math.max(1e-6, max - min);
    return displayValues.map((v) => Math.max(0, Math.min(100, ((v - min) / span) * 100)));
  }, [displayValues, min, max]);

  const segments = useMemo<TrackSegment[]>(() => {
    const sorted = [...pcts].sort((a, b) => a - b);
    if (sorted.length === 0) {
      return [{ key: 'full', fromPct: 0, toPct: 100, active: false }];
    }
    if (sorted.length === 1) {
      const p = sorted[0];
      if (centered) {
        return p >= 50
          ? [
              { key: 'inactive-l', fromPct: 0, toPct: 50, active: false },
              { key: 'active-c', fromPct: 50, toPct: p, active: true },
              { key: 'inactive-r', fromPct: p, toPct: 100, active: false },
            ]
          : [
              { key: 'inactive-l', fromPct: 0, toPct: p, active: false },
              { key: 'active-c', fromPct: p, toPct: 50, active: true },
              { key: 'inactive-r', fromPct: 50, toPct: 100, active: false },
            ];
      }
      return [
        { key: 'active-0', fromPct: 0, toPct: p, active: true },
        { key: 'inactive-1', fromPct: p, toPct: 100, active: false },
      ];
    }
    const list: TrackSegment[] = [{ key: 'lead', fromPct: 0, toPct: sorted[0], active: false }];
    for (let i = 0; i < sorted.length - 1; i++) {
      list.push({
        key: `seg-${i}`,
        fromPct: sorted[i],
        toPct: sorted[i + 1],
        active: i % 2 === 0,
      });
    }
    list.push({
      key: 'trail',
      fromPct: sorted[sorted.length - 1],
      toPct: 100,
      active: false,
    });
    return list;
  }, [pcts, centered]);

  const tickPcts = useMemo(() => {
    if (!showTicks || step <= 0 || max <= min) return [];
    const totalSteps = Math.floor((max - min) / step);
    const count = Math.min(21, totalSteps + 1);
    if (count <= 1) return [];
    const list: Array<{ pct: number; active: boolean }> = [];
    const sorted = [...pcts].sort((a, b) => a - b);
    for (let idx = 0; idx < count; idx++) {
      const pct = (idx / (count - 1)) * 100;
      const nearThumb = sorted.some((tp) => Math.abs(tp - pct) < 3.8);
      if (nearThumb) continue;
      const active =
        sorted.length === 1
          ? centered
            ? pct > Math.min(50, sorted[0]) && pct < Math.max(50, sorted[0])
            : pct < sorted[0]
          : sorted.length >= 2 && pct > sorted[0] && pct < sorted[sorted.length - 1];
      list.push({ pct, active });
    }
    return list;
  }, [showTicks, step, min, max, pcts, centered]);

  const maxThumbPct = pcts.length > 0 ? Math.max(...pcts) : 0;

  return (
    <div className={cn('cu-field cu-slider-field', className)}>
      {(label || showValue) && (
        <div className="cu-slider-header">
          {label && <span className="cu-field-label">{label}</span>}
          {showValue && <span className="cu-slider-value">{displayValues.join(' – ')}</span>}
        </div>
      )}
      <RadixSlider.Root
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        onValueChange={(next) => {
          if (value === undefined) setInternalValue(next);
          onValueChange?.(next);
        }}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-label={ariaLabel ?? label}
        className="cu-slider-root"
      >
        <RadixSlider.Track className="cu-slider-track">
          <RadixSlider.Range className="cu-slider-range--sr" />
          {segments.map((seg) => {
            if (seg.fromPct === 0 && seg.toPct < 2.5) return null;
            if (seg.toPct === 100 && seg.fromPct > 97.5) return null;
            if (seg.toPct - seg.fromPct < 2.5 && seg.fromPct > 0 && seg.toPct < 100) return null;
            // Match Radix getThumbInBoundsOffset for stable 6px thumb (halfW = 3px)
            const fromOffset = seg.fromPct === 0 ? 0 : (1 - seg.fromPct / 50) * 3;
            const toOffset = seg.toPct === 100 ? 0 : (1 - seg.toPct / 50) * 3;
            const isCenterLeft = centered && seg.fromPct === 50;
            const isCenterRight = centered && seg.toPct === 50;
            const left =
              seg.fromPct === 0
                ? '0px'
                : isCenterLeft
                  ? seg.active
                    ? 'calc(50% - 6px)'
                    : 'calc(50% + 8px)'
                  : `calc(${seg.fromPct}% + ${(fromOffset + 8).toFixed(2)}px)`;
            const right =
              seg.toPct === 100
                ? '0px'
                : isCenterRight
                  ? seg.active
                    ? 'calc(50% - 6px)'
                    : 'calc(50% + 8px)'
                  : `calc(${100 - seg.toPct}% + ${(8 - toOffset).toFixed(2)}px)`;
            return (
              <span
                key={seg.key}
                aria-hidden="true"
                className={cn(
                  'cu-slider-seg',
                  seg.active ? 'cu-slider-seg--active' : 'cu-slider-seg--inactive',
                )}
                style={{ left, right }}
              />
            );
          })}
          {!showTicks && !centered && maxThumbPct < 95 && (
            <span className="cu-slider-stop-dot" aria-hidden="true" />
          )}
          {tickPcts.map((tick) => (
            <span
              key={tick.pct}
              aria-hidden="true"
              className={cn(
                'cu-slider-tick',
                tick.active ? 'cu-slider-tick--active' : 'cu-slider-tick--inactive',
              )}
              style={{ left: `calc(6px + ${(tick.pct / 100).toFixed(4)} * (100% - 12px))` }}
            />
          ))}
        </RadixSlider.Track>
        {Array.from({ length: thumbCount }).map((_, idx) => (
          <RadixSlider.Thumb key={`thumb-${idx}`} className="cu-slider-thumb cu-focus-ring">
            <span className="cu-slider-badge" aria-hidden="true">
              {displayValues[idx]}
            </span>
          </RadixSlider.Thumb>
        ))}
      </RadixSlider.Root>
    </div>
  );
}
