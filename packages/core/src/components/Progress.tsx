import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { cn } from './cn.js';

/* ==========================================================================
   Material 3 Expressive Morphing Engine (LoadingIndicator)
   Uses Google M3's 7 canonical shapes in ordered sequence:
     SoftBurst -> Cookie9 -> Pentagon -> Pill -> Sunny -> Cookie4 -> Oval
   Built via rounded-corner Euclidean polygons, equal arc-length perimeter
   resampling (N = 96), and optimal cyclic vertex correspondence so every
   morph glides cleanly without polar beating or backward jumps.
   ========================================================================== */
interface Point2D {
  x: number;
  y: number;
}

const SHAPE_SAMPLE_COUNT = 96;
const CLEAR_GAP_PX = 4;

function makeStarPolygonVertices(points: number, outerR: number, innerR: number | null): Point2D[] {
  const verts: Point2D[] = [];
  for (let i = 0; i < points; i++) {
    const aOut = (i / points) * Math.PI * 2 - Math.PI / 2;
    verts.push({ x: 50 + outerR * Math.cos(aOut), y: 50 + outerR * Math.sin(aOut) });
    if (innerR !== null) {
      const aIn = ((i + 0.5) / points) * Math.PI * 2 - Math.PI / 2;
      verts.push({ x: 50 + innerR * Math.cos(aIn), y: 50 + innerR * Math.sin(aIn) });
    }
  }
  return verts;
}

function roundPolygonCorners(verts: Point2D[], roundRatio: number, segsPerCorner = 8): Point2D[] {
  const n = verts.length;
  const dense: Point2D[] = [];
  for (let i = 0; i < n; i++) {
    const prev = verts[(i - 1 + n) % n];
    const curr = verts[i];
    const next = verts[(i + 1) % n];
    const d1 = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    const d2 = Math.hypot(next.x - curr.x, next.y - curr.y);
    const cut = Math.min(d1, d2) * roundRatio * 0.5;
    const ax = curr.x + ((prev.x - curr.x) * cut) / Math.max(1e-6, d1);
    const ay = curr.y + ((prev.y - curr.y) * cut) / Math.max(1e-6, d1);
    const bx = curr.x + ((next.x - curr.x) * cut) / Math.max(1e-6, d2);
    const by = curr.y + ((next.y - curr.y) * cut) / Math.max(1e-6, d2);
    for (let s = 0; s <= segsPerCorner; s++) {
      const t = s / segsPerCorner;
      const u = 1 - t;
      dense.push({
        x: u * u * ax + 2 * u * t * curr.x + t * t * bx,
        y: u * u * ay + 2 * u * t * curr.y + t * t * by,
      });
    }
  }
  return dense;
}

function resampleClosedCurve(pts: Point2D[], count: number): Point2D[] {
  const m = pts.length;
  const dists: number[] = [0];
  for (let i = 0; i < m; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % m];
    dists.push(dists[i] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  const total = Math.max(1e-6, dists[m]);
  const out: Point2D[] = [];
  let seg = 0;
  for (let k = 0; k < count; k++) {
    const target = (k / count) * total;
    while (seg < m - 1 && dists[seg + 1] < target) {
      seg++;
    }
    const span = Math.max(1e-6, dists[seg + 1] - dists[seg]);
    const t = (target - dists[seg]) / span;
    const a = pts[seg];
    const b = pts[(seg + 1) % m];
    out.push({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    });
  }
  return out;
}

function buildPillPoints(rx: number, ry: number): Point2D[] {
  const halfStraight = rx - ry;
  const raw: Point2D[] = [];
  for (let i = 0; i <= 8; i++) {
    raw.push({ x: 50 + (i / 8) * halfStraight, y: 50 - ry });
  }
  for (let i = 1; i <= 24; i++) {
    const a = -Math.PI / 2 + (i / 24) * Math.PI;
    raw.push({ x: 50 + halfStraight + ry * Math.cos(a), y: 50 + ry * Math.sin(a) });
  }
  for (let i = 1; i <= 16; i++) {
    raw.push({ x: 50 + halfStraight - (i / 16) * (halfStraight * 2), y: 50 + ry });
  }
  for (let i = 1; i <= 24; i++) {
    const a = Math.PI / 2 + (i / 24) * Math.PI;
    raw.push({ x: 50 - halfStraight + ry * Math.cos(a), y: 50 + ry * Math.sin(a) });
  }
  for (let i = 1; i < 8; i++) {
    raw.push({ x: 50 - halfStraight + (i / 8) * halfStraight, y: 50 - ry });
  }
  return resampleClosedCurve(raw, SHAPE_SAMPLE_COUNT);
}

function buildOvalPoints(rx: number, ry: number): Point2D[] {
  const raw: Point2D[] = [];
  for (let i = 0; i < 120; i++) {
    const a = -Math.PI / 2 + (i / 120) * Math.PI * 2;
    raw.push({ x: 50 + rx * Math.cos(a), y: 50 + ry * Math.sin(a) });
  }
  return resampleClosedCurve(raw, SHAPE_SAMPLE_COUNT);
}

const M3_CANONICAL_SHAPES: Point2D[][] = [
  resampleClosedCurve(
    roundPolygonCorners(makeStarPolygonVertices(10, 44, 33), 0.72),
    SHAPE_SAMPLE_COUNT,
  ), // 0: SoftBurst
  resampleClosedCurve(
    roundPolygonCorners(makeStarPolygonVertices(9, 43, 35), 0.78),
    SHAPE_SAMPLE_COUNT,
  ), // 1: Cookie9
  resampleClosedCurve(
    roundPolygonCorners(makeStarPolygonVertices(5, 44, null), 0.42),
    SHAPE_SAMPLE_COUNT,
  ), // 2: Pentagon
  buildPillPoints(42, 26), // 3: Pill
  resampleClosedCurve(
    roundPolygonCorners(makeStarPolygonVertices(8, 44, 31), 0.65),
    SHAPE_SAMPLE_COUNT,
  ), // 4: Sunny
  resampleClosedCurve(
    roundPolygonCorners(makeStarPolygonVertices(4, 44, 30), 0.76),
    SHAPE_SAMPLE_COUNT,
  ), // 5: Cookie4
  buildOvalPoints(30, 43), // 6: Oval
];

function computeBestCyclicShift(shapeA: Point2D[], shapeB: Point2D[]): number {
  const n = shapeA.length;
  let bestShift = 0;
  let bestCost = Number.POSITIVE_INFINITY;
  for (let shift = 0; shift < n; shift++) {
    let cost = 0;
    for (let i = 0; i < n; i++) {
      const a = shapeA[i];
      const b = shapeB[(i + shift) % n];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      cost += dx * dx + dy * dy;
    }
    if (cost < bestCost) {
      bestCost = cost;
      bestShift = shift;
    }
  }
  return bestShift;
}

const M3_PAIR_SHIFTS: number[] = M3_CANONICAL_SHAPES.map((shapeA, idx) =>
  computeBestCyclicShift(shapeA, M3_CANONICAL_SHAPES[(idx + 1) % M3_CANONICAL_SHAPES.length]),
);

function buildSmoothClosedSvgPath(pts: Point2D[]): string {
  const len = pts.length;
  const startMidX = (pts[len - 1].x + pts[0].x) / 2;
  const startMidY = (pts[len - 1].y + pts[0].y) / 2;
  const commands: string[] = [`M ${startMidX.toFixed(2)} ${startMidY.toFixed(2)}`];
  for (let i = 0; i < len; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % len];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    commands.push(
      `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`,
    );
  }
  commands.push('Z');
  return commands.join(' ');
}

function interpolateMorphPath(stepIdxA: number, t: number): string {
  const shapeCount = M3_CANONICAL_SHAPES.length;
  const idxA = ((stepIdxA % shapeCount) + shapeCount) % shapeCount;
  const idxB = (idxA + 1) % shapeCount;
  const shapeA = M3_CANONICAL_SHAPES[idxA];
  const shapeB = M3_CANONICAL_SHAPES[idxB];
  const shift = M3_PAIR_SHIFTS[idxA];
  const n = shapeA.length;

  const blended: Point2D[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = shapeA[i];
    const b = shapeB[(i + shift) % n];
    blended[i] = {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    };
  }
  return buildSmoothClosedSvgPath(blended);
}

function easeOutExpressive(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return 1 - (1 - clamped) ** 3;
}

function easeInOutExpressive(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return clamped < 0.5 ? 4 * clamped * clamped * clamped : 1 - (-2 * clamped + 2) ** 3 / 2;
}

/* ==========================================================================
   LinearProgress (M3 Expressive Flat & Wavy — Strictly Disjoint Geometry)
   Renders in 1:1 CSS-pixel SVG coordinates so caps & stop dots stay round
   and active/inactive tracks maintain an exact transparent CLEAR_GAP_PX space.
   ========================================================================== */
function buildWorldSineWavePath(
  startX: number,
  endX: number,
  centerY: number,
  amplitude: number,
  wavelength: number,
  phasePx: number,
): string {
  const len = endX - startX;
  if (len <= 0.25) return '';
  const step = 2;
  const parts: string[] = [];
  for (let x = startX; x < endX; x += step) {
    const y = centerY + amplitude * Math.sin(((x - phasePx) / wavelength) * Math.PI * 2);
    parts.push(`${x === startX ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  const endY = centerY + amplitude * Math.sin(((endX - phasePx) / wavelength) * Math.PI * 2);
  parts.push(`L ${endX.toFixed(1)} ${endY.toFixed(2)}`);
  return parts.join(' ');
}

export interface LinearProgressProps {
  value?: number;
  variant?: 'flat' | 'wavy';
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function LinearProgress({
  value,
  variant = 'flat',
  size = 'md',
  label = 'Loading progress',
  className,
}: LinearProgressProps) {
  const theme = useOptionalTheme();
  const paused = theme?.pauseAnimations ?? false;
  const isIndeterminate = value === undefined;
  const clamped = isIndeterminate ? 0 : Math.max(0, Math.min(100, value));

  const hostRef = useRef<HTMLDivElement | null>(null);
  const [measuredWidth, setMeasuredWidth] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  useIsomorphicLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const syncWidth = () => {
      if (el.clientWidth > 0) {
        setMeasuredWidth(el.clientWidth);
      }
    };
    syncWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const needsRaf = (variant === 'wavy' || isIndeterminate) && !paused;
  useEffect(() => {
    if (!needsRaf) {
      lastTimeRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (typeof window === 'undefined') return;
      if (lastTimeRef.current !== null) {
        const dt = Math.min(0.1, Math.max(0, (now - lastTimeRef.current) / 1000));
        elapsedRef.current += dt;
        setElapsedSec(elapsedRef.current);
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [needsRaf]);

  const geometry = useMemo(() => {
    const width = measuredWidth > 0 ? measuredWidth : 300;
    const strokeW = size === 'md' ? (variant === 'wavy' ? 4.5 : 5) : 3.5;
    const capR = strokeW / 2;
    const viewH = variant === 'wavy' ? Math.max(14, strokeW + 8) : Math.max(8, strokeW + 2);
    const centerY = viewH / 2;
    const startC = capR;
    const endC = Math.max(startC, width - capR);
    const usable = Math.max(0, endC - startC);
    const clearance = strokeW + CLEAR_GAP_PX;
    const stopDotR = Math.min(2.2, capR);
    const wavelength = 38;
    const wavePhase = elapsedSec * 35;

    if (isIndeterminate) {
      const cycleSec = 2.3;
      const u = (elapsedSec % cycleSec) / cycleSec;
      const headFrac = Math.min(1, easeOutExpressive(Math.min(1, u * 1.25)));
      const tailFrac = u < 0.2 ? 0 : easeInOutExpressive((u - 0.2) / 0.8);
      const rawStart = startC + tailFrac * usable;
      const rawEnd = startC + headFrac * usable;
      const aStart = Math.max(startC, Math.min(endC, rawStart));
      const aEnd = Math.max(aStart, Math.min(endC, rawEnd));
      const hasActive = aEnd - aStart >= 1.5;

      const preEnd = hasActive ? aStart - clearance : startC - 1;
      const hasPreTrack = preEnd - startC >= 0.5;
      const postStart = hasActive ? aEnd + clearance : startC;
      const hasPostTrack = endC - postStart >= 0.5;

      const amplitude = variant === 'wavy' ? 2.8 : 0;
      const activePath =
        hasActive && variant === 'wavy'
          ? buildWorldSineWavePath(aStart, aEnd, centerY, amplitude, wavelength, wavePhase)
          : '';

      return {
        width,
        viewH,
        centerY,
        strokeW,
        startC,
        endC,
        stopDotR,
        hasActive,
        aStart,
        aEnd,
        activePath,
        hasPreTrack,
        preStart: startC,
        preEnd,
        hasPostTrack,
        postStart,
        postEnd: endC,
        showStopDot: false,
      };
    }

    // Determinate [0..100]
    const hasActive = clamped > 0.25 && usable > 1;
    const aStart = startC;
    const aEnd = hasActive ? startC + (usable * clamped) / 100 : startC;
    const flatRamp = clamped >= 95 ? Math.max(0, (100 - clamped) / 5) : 1;
    const amplitude = variant === 'wavy' ? 2.8 * flatRamp : 0;
    const activePath =
      hasActive && variant === 'wavy' && amplitude > 0.05
        ? buildWorldSineWavePath(aStart, aEnd, centerY, amplitude, wavelength, -wavePhase)
        : '';

    const postStart = hasActive ? aEnd + clearance : startC;
    const hasPostTrack = clamped < 99.8 && endC - postStart >= 0.5;
    const showStopDot = clamped < 99.8 && (hasPostTrack || aEnd + clearance < endC);

    return {
      width,
      viewH,
      centerY,
      strokeW,
      startC,
      endC,
      stopDotR,
      hasActive,
      aStart,
      aEnd,
      activePath,
      hasPreTrack: false,
      preStart: startC,
      preEnd: startC,
      hasPostTrack,
      postStart,
      postEnd: endC,
      showStopDot,
    };
  }, [measuredWidth, size, variant, isIndeterminate, clamped, elapsedSec]);

  const isRealViewport =
    typeof document !== 'undefined' && document.documentElement.clientWidth > 0;
  const isSvgVisible = !isRealViewport || measuredWidth > 0;

  return (
    <div
      ref={hostRef}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={isIndeterminate ? undefined : clamped}
      data-progress-mode={isIndeterminate ? 'indeterminate' : 'determinate'}
      className={cn('cu-progress-wavy', className)}
      style={{ height: geometry.viewH }}
    >
      <svg
        viewBox={`0 0 ${geometry.width} ${geometry.viewH}`}
        className="cu-progress-wavy-svg"
        style={isSvgVisible ? undefined : { visibility: 'hidden' }}
        aria-hidden="true"
      >
        {geometry.hasPreTrack && (
          <line
            x1={geometry.preStart}
            y1={geometry.centerY}
            x2={geometry.preEnd}
            y2={geometry.centerY}
            strokeWidth={geometry.strokeW}
            className="cu-progress-wavy-track"
          />
        )}
        {geometry.hasPostTrack && (
          <line
            x1={geometry.postStart}
            y1={geometry.centerY}
            x2={geometry.postEnd}
            y2={geometry.centerY}
            strokeWidth={geometry.strokeW}
            className="cu-progress-wavy-track"
          />
        )}
        {geometry.hasActive &&
          (geometry.activePath ? (
            <path
              d={geometry.activePath}
              strokeWidth={geometry.strokeW}
              className="cu-progress-wavy-indicator"
            />
          ) : (
            <line
              x1={geometry.aStart}
              y1={geometry.centerY}
              x2={geometry.aEnd}
              y2={geometry.centerY}
              strokeWidth={geometry.strokeW}
              className="cu-progress-wavy-indicator"
            />
          ))}
        {geometry.showStopDot && (
          <circle
            cx={geometry.endC}
            cy={geometry.centerY}
            r={geometry.stopDotR}
            className="cu-progress-stop-dot"
          />
        )}
      </svg>
    </div>
  );
}

/* ==========================================================================
   CircularProgress (M3 Expressive Flat & Wavy — Disjoint Non-Overlapping Arcs)
   Zero closed full-ring circle underneath waves; trailing inactive track
   arc begins cleanly AFTER cap + CLEAR_GAP_PX and ends cleanly BEFORE cap + gap.
   ========================================================================== */
function buildCircularArcPath(
  cx: number,
  cy: number,
  r: number,
  startAng: number,
  endAng: number,
): string {
  const sweep = endAng - startAng;
  if (sweep <= 0.01) return '';
  if (sweep >= Math.PI * 2 - 0.01) {
    const x1 = cx + r * Math.cos(startAng);
    const y1 = cy + r * Math.sin(startAng);
    const midAng = startAng + Math.PI;
    const x2 = cx + r * Math.cos(midAng);
    const y2 = cy + r * Math.sin(midAng);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 1 1 ${x2.toFixed(2)} ${y2.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 1 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  const x1 = cx + r * Math.cos(startAng);
  const y1 = cy + r * Math.sin(startAng);
  const x2 = cx + r * Math.cos(endAng);
  const y2 = cy + r * Math.sin(endAng);
  const largeArc = sweep > Math.PI ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function buildWavyArcPath(
  cx: number,
  cy: number,
  r: number,
  startAng: number,
  endAng: number,
  amplitude: number,
  lobes: number,
  wavePhaseRad: number,
): string {
  const sweep = endAng - startAng;
  if (sweep <= 0.01) return '';
  const steps = Math.max(24, Math.round((sweep / (Math.PI * 2)) * 108));
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = startAng + (i / steps) * sweep;
    const rr = r + amplitude * Math.sin(lobes * (theta - startAng) + wavePhaseRad);
    const x = cx + rr * Math.cos(theta);
    const y = cy + rr * Math.sin(theta);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

export interface CircularProgressProps {
  value?: number;
  variant?: 'flat' | 'wavy';
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export function CircularProgress({
  value,
  variant = 'flat',
  size = 44,
  strokeWidth = 4,
  label = 'Loading',
  className,
}: CircularProgressProps) {
  const theme = useOptionalTheme();
  const paused = theme?.pauseAnimations ?? false;
  const isIndeterminate = value === undefined;
  const clamped = isIndeterminate ? 0 : Math.max(0, Math.min(100, value));

  const [elapsedSec, setElapsedSec] = useState(0);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  const needsRaf = (isIndeterminate || variant === 'wavy') && !paused;
  useEffect(() => {
    if (!needsRaf) {
      lastTimeRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (typeof window === 'undefined') return;
      if (lastTimeRef.current !== null) {
        const dt = Math.min(0.1, Math.max(0, (now - lastTimeRef.current) / 1000));
        elapsedRef.current += dt;
        setElapsedSec(elapsedRef.current);
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [needsRaf]);

  const arcs = useMemo(() => {
    const cx = size / 2;
    const cy = size / 2;
    const activeSw = variant === 'wavy' ? Math.max(2.5, strokeWidth * 0.9) : strokeWidth;
    const trackSw = Math.max(2.2, activeSw * 0.88);
    const flatRamp = isIndeterminate ? 1 : clamped >= 95 ? Math.max(0, (100 - clamped) / 5) : 1;
    const amplitude = variant === 'wavy' ? 1.55 * flatRamp : 0;
    const radius = Math.max(6, (size - activeSw - amplitude * 2 - 2) / 2);
    const circumference = 2 * Math.PI * radius;
    const lobes = Math.max(8, Math.round(circumference / 15));
    const clearanceRad = (activeSw / 2 + trackSw / 2 + CLEAR_GAP_PX) / radius;

    let activeStart = -Math.PI / 2;
    let activeSweep = 0;
    if (isIndeterminate) {
      const spinRad = elapsedSec * 2.65; // calm continuous clockwise spin
      const breath = 0.5 - 0.5 * Math.cos(elapsedSec * 1.45);
      activeStart = -Math.PI / 2 + spinRad;
      activeSweep = Math.PI * (0.45 + 0.95 * breath);
    } else {
      activeSweep = (clamped / 100) * Math.PI * 2;
    }

    const hasActive = activeSweep > 0.04;
    const isFull = !isIndeterminate && clamped >= 99.5;

    const activePath = hasActive
      ? amplitude > 0.05 && !isFull
        ? buildWavyArcPath(
            cx,
            cy,
            radius,
            activeStart,
            activeStart + activeSweep,
            amplitude,
            lobes,
            -elapsedSec * 3.0,
          )
        : buildCircularArcPath(
            cx,
            cy,
            radius,
            activeStart,
            activeStart + (isFull ? Math.PI * 2 : activeSweep),
          )
      : '';

    let trackPath = '';
    if (!hasActive) {
      trackPath = buildCircularArcPath(cx, cy, radius, -Math.PI / 2, Math.PI * 1.5);
    } else if (!isFull) {
      const trackStart = activeStart + activeSweep + clearanceRad;
      const trackEnd = activeStart + Math.PI * 2 - clearanceRad;
      if (trackEnd - trackStart > 0.06) {
        trackPath = buildCircularArcPath(cx, cy, radius, trackStart, trackEnd);
      }
    }

    return { activeSw, trackSw, activePath, trackPath };
  }, [size, strokeWidth, variant, isIndeterminate, clamped, elapsedSec]);

  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={isIndeterminate ? undefined : clamped}
      className={cn('cu-progress-circular', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {arcs.trackPath && (
          <path
            d={arcs.trackPath}
            strokeWidth={arcs.trackSw}
            className="cu-progress-circular-track"
          />
        )}
        {arcs.activePath && (
          <path
            d={arcs.activePath}
            strokeWidth={arcs.activeSw}
            className={
              variant === 'wavy' ? 'cu-progress-circular-wavy-bar' : 'cu-progress-circular-bar-path'
            }
          />
        )}
      </svg>
    </span>
  );
}

/* ==========================================================================
   LoadingIndicator (M3 Expressive 7-Shape Sequential Morph)
   ========================================================================== */
export interface LoadingIndicatorProps {
  size?: number;
  contained?: boolean;
  label?: string;
  className?: string;
}

export function LoadingIndicator({
  size = 48,
  contained = true,
  label = 'Loading',
  className,
}: LoadingIndicatorProps) {
  const theme = useOptionalTheme();
  const paused = theme?.pauseAnimations ?? false;
  const stepAccRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const [stepProgress, setStepProgress] = useState(0);
  const clipTitleId = useId();

  useEffect(() => {
    if (paused) {
      lastTimeRef.current = null;
      return;
    }
    let rafId = 0;
    const stepDurationSec = 0.65;
    const tick = (now: number) => {
      if (typeof window === 'undefined') return;
      if (lastTimeRef.current !== null) {
        const dt = Math.min(0.1, Math.max(0, (now - lastTimeRef.current) / 1000));
        stepAccRef.current += dt / stepDurationSec;
        setStepProgress(stepAccRef.current);
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const shapeIndex = Math.floor(stepProgress);
  const rawPhase = stepProgress - shapeIndex;
  // Crisp morph during first 72% of interval followed by brief settle plateau on iconic shape
  const morphPhase = Math.min(1, rawPhase / 0.72);
  const easedFrac = easeInOutExpressive(morphPhase);
  // Continuous monotonic clockwise rotation (+90deg per morph step + slow drift)
  const continuousAngleDeg = (shapeIndex + easedFrac) * 90 + stepProgress * 18;

  const pathData = useMemo(
    () => interpolateMorphPath(shapeIndex, easedFrac),
    [shapeIndex, easedFrac],
  );

  const innerSize = contained ? Math.round((size * 38) / 48) : size;

  return (
    <span
      role="status"
      aria-label={label}
      aria-labelledby={clipTitleId}
      className={cn(
        'cu-loading-indicator',
        contained && 'cu-loading-indicator--contained',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <span id={clipTitleId} className="cu-sr-only">
        {label}
      </span>
      <svg
        width={innerSize}
        height={innerSize}
        viewBox="0 0 100 100"
        className="cu-loading-svg"
        style={{ transform: `rotate(${continuousAngleDeg.toFixed(2)}deg)` }}
        aria-hidden="true"
      >
        <path d={pathData} fill="currentColor" />
      </svg>
    </span>
  );
}
