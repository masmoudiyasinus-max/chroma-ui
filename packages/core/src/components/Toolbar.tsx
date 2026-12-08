import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn.js';

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'floating' | 'docked';
  tone?: 'standard' | 'vibrant';
  orientation?: 'horizontal' | 'vertical';
  fab?: ReactNode;
}

export function Toolbar({
  variant = 'floating',
  tone = 'standard',
  orientation = 'horizontal',
  fab,
  className,
  children,
  ...props
}: ToolbarProps) {
  return (
    <div
      className={cn(
        'cu-toolbar-wrap',
        orientation === 'vertical' && 'cu-toolbar-wrap--vertical',
        className,
      )}
    >
      <div
        role="toolbar"
        aria-orientation={orientation}
        className={cn(
          'cu-toolbar',
          `cu-toolbar--${variant}`,
          `cu-toolbar--${tone}`,
          orientation === 'vertical' && 'cu-toolbar--vertical',
        )}
        {...props}
      >
        {children}
      </div>
      {fab}
    </div>
  );
}
