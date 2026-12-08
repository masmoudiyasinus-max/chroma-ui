import type { CSSProperties, HTMLAttributes } from 'react';
import { cn } from './cn.js';

export interface MaterialSymbolProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  size?: number;
  filled?: boolean;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  grade?: number;
}

/**
 * Variable Material Symbols Rounded icon supporting FILL (0 -> 1),
 * Weight (100..700), Grade (-50..200), and Optical Size (20..48).
 */
export function MaterialSymbol({
  name,
  size = 20,
  filled,
  weight = 400,
  grade,
  className,
  style,
  ...props
}: MaterialSymbolProps) {
  const opsz = Math.max(20, Math.min(48, Math.round(size)));
  const mergedStyle: CSSProperties = {
    fontSize: size,
    width: size,
    height: size,
    '--cu-symbol-wght': weight,
    '--cu-symbol-opsz': opsz,
    ...(filled !== undefined ? { '--cu-symbol-fill': filled ? 1 : 0 } : {}),
    ...(grade !== undefined ? { '--cu-symbol-grad': grade } : {}),
    ...style,
  } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      className={cn('cu-symbol', filled && 'cu-symbol--filled', className)}
      style={mergedStyle}
      {...props}
    >
      {name}
    </span>
  );
}
