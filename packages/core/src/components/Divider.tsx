import type { HTMLAttributes } from 'react';
import { cn } from './cn.js';

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  inset?: 'none' | 'start' | 'middle';
  label?: string;
}

export function Divider({
  orientation = 'horizontal',
  inset = 'none',
  label,
  className,
  ...props
}: DividerProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn('cu-divider-labeled', className)}
        {...props}
      >
        <span className="cu-divider-line" />
        <span className="cu-divider-label">{label}</span>
        <span className="cu-divider-line" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'cu-divider',
        `cu-divider--${orientation}`,
        inset !== 'none' && `cu-divider--inset-${inset}`,
        className,
      )}
      {...props}
    />
  );
}
