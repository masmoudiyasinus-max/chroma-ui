import { X } from 'lucide-react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { cn } from './cn.js';

export type BadgeTone =
  | 'neutral'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'success'
  | 'warning'
  | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = 'primary', className, ...props }: BadgeProps) {
  return <span className={cn('cu-badge', `cu-tone--${tone}`, className)} {...props} />;
}

export interface ChipProps {
  selected?: boolean;
  disabled?: boolean;
  leadingIcon?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onRemove?: () => void;
  className?: string;
  children: ReactNode;
}

export function Chip({
  selected = false,
  disabled = false,
  leadingIcon,
  onClick,
  onRemove,
  className,
  children,
}: ChipProps) {
  return (
    <div
      className={cn(
        'cu-chip',
        selected && 'cu-chip--selected',
        disabled && 'cu-chip--disabled',
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        onClick={onClick}
        className="cu-chip-trigger cu-focus-ring"
      >
        {leadingIcon}
        <span>{children}</span>
      </button>
      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          aria-label="Remove"
          className="cu-chip-remove cu-focus-ring"
          onClick={onRemove}
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
