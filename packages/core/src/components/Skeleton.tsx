import type { CSSProperties } from 'react';
import { cn } from './cn.js';

export interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: CSSProperties;
}

export function Skeleton({ variant = 'rect', width, height, className, style }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('cu-skeleton', `cu-skeleton--${variant}`, className)}
      style={{ width, height, ...style }}
    />
  );
}
