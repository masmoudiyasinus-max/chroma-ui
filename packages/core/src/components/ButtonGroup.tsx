import { Check, ChevronDown } from 'lucide-react';
import { type HTMLAttributes, type ReactNode, useRef, useState } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from './Button.js';
import { cn } from './cn.js';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './DropdownMenu.js';
import { useGlidingIndicator } from './useGlidingIndicator.js';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'standard' | 'connected';
}

export function ButtonGroup({
  variant = 'connected',
  className,
  children,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn('cu-btn-group', `cu-btn-group--${variant}`, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedButtonGroupProps {
  options: SegmentedOption[];
  value: string | string[];
  onChange: (next: string | string[]) => void;
  multiple?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  'aria-label'?: string;
}

export function SegmentedButtonGroup({
  options,
  value,
  onChange,
  multiple = false,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: SegmentedButtonGroupProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selectedSet = new Set(Array.isArray(value) ? value : [value]);
  const indicator = useGlidingIndicator({
    containerRef: rootRef,
    activeSelector: '.cu-segmented-btn--selected',
    enabled: !multiple,
    deps: [value, size, options.length],
  });

  const handleToggle = (itemValue: string) => {
    if (multiple) {
      const next = new Set(selectedSet);
      if (next.has(itemValue)) {
        next.delete(itemValue);
      } else {
        next.add(itemValue);
      }
      onChange(Array.from(next));
      return;
    }
    onChange(itemValue);
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'cu-segmented',
        `cu-segmented--${size}`,
        indicator.ready && 'cu-segmented--has-indicator',
        className,
      )}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className={cn(
            'cu-segmented-indicator',
            indicator.animate && 'cu-segmented-indicator--animate',
          )}
          style={{
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            width: indicator.width,
            height: indicator.height,
          }}
        />
      )}
      {options.map((opt) => {
        const selected = selectedSet.has(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            disabled={opt.disabled}
            aria-pressed={selected}
            onClick={() => handleToggle(opt.value)}
            className={cn(
              'cu-segmented-btn cu-focus-ring',
              selected && 'cu-segmented-btn--selected',
            )}
          >
            {selected ? <Check size={15} aria-hidden="true" /> : opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface SplitButtonProps {
  label: string;
  onClick?: () => void;
  leadingIcon?: ReactNode;
  variant?: Extract<ButtonVariant, 'filled' | 'tonal' | 'outlined'>;
  size?: Extract<ButtonSize, 'sm' | 'md' | 'lg'>;
  disabled?: boolean;
  menuLabel?: string;
  children: ReactNode;
  className?: string;
}

export function SplitButton({
  label,
  onClick,
  leadingIcon,
  variant = 'filled',
  size = 'md',
  disabled = false,
  menuLabel = 'More options',
  children,
  className,
}: SplitButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn('cu-split-btn', className)}>
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        leadingIcon={leadingIcon}
        onClick={onClick}
        className="cu-split-btn-main"
      >
        {label}
      </Button>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant}
            size={size}
            disabled={disabled}
            aria-label={menuLabel}
            data-open={open ? 'true' : 'false'}
            className={cn('cu-split-btn-trigger', open && 'cu-split-btn-trigger--open')}
          >
            <ChevronDown size={16} className="cu-split-btn-chevron" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">{children}</DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
