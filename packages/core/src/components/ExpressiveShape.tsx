import { type CSSProperties, type ReactNode, useId } from 'react';
import { cn } from './cn.js';

export type ExpressiveShapeName =
  | 'circle'
  | 'clover-4'
  | 'clover-8'
  | 'cookie-7'
  | 'flower'
  | 'burst'
  | 'arch'
  | 'pill';

function buildPolygonWavePath(lobes: number, innerRatio: number, outerRatio: number): string {
  const steps = lobes * 12;
  const cx = 50;
  const cy = 50;
  const points: string[] = [];

  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const wave = (Math.cos(lobes * theta) + 1) / 2;
    const r = innerRatio + (outerRatio - innerRatio) * wave;
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  points.push('Z');
  return points.join(' ');
}

export const EXPRESSIVE_SHAPE_PATHS: Record<ExpressiveShapeName, string> = {
  circle: 'M 50 4 A 46 46 0 1 1 49.99 4 Z',
  'clover-4': buildPolygonWavePath(4, 30, 47),
  'clover-8': buildPolygonWavePath(8, 36, 47),
  'cookie-7': buildPolygonWavePath(7, 39, 47),
  flower: buildPolygonWavePath(6, 33, 47),
  burst: buildPolygonWavePath(12, 38, 47),
  arch: 'M 8 52 A 42 42 0 0 1 92 52 L 92 84 Q 92 92 84 92 L 16 92 Q 8 92 8 84 Z',
  pill: 'M 28 10 L 72 10 A 40 40 0 0 1 72 90 L 28 90 A 40 40 0 0 1 28 10 Z',
};

export interface ExpressiveShapeProps {
  shape?: ExpressiveShapeName;
  size?: number;
  tone?: 'primary' | 'secondary' | 'tertiary' | 'surface';
  animate?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function ExpressiveShape({
  shape = 'clover-4',
  size = 64,
  tone = 'primary',
  animate = false,
  children,
  className,
  style,
}: ExpressiveShapeProps) {
  const clipId = useId();
  const path = EXPRESSIVE_SHAPE_PATHS[shape];

  return (
    <span
      className={cn(
        'cu-expressive-shape',
        `cu-expressive-shape--${tone}`,
        animate && 'cu-expressive-shape--spin',
        className,
      )}
      style={{ width: size, height: size, ...style }}
    >
      <svg viewBox="0 0 100 100" className="cu-expressive-shape-svg" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={path} />
          </clipPath>
        </defs>
        <path d={path} fill="currentColor" />
      </svg>
      {children && (
        <span className="cu-expressive-shape-content" style={{ clipPath: `url(#${clipId})` }}>
          {children}
        </span>
      )}
    </span>
  );
}
