import type { ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import { cn } from './cn.js';
import { useRipple } from './useRipple.js';

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'ghost' | 'danger';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonShape = 'round' | 'square';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  pressed?: boolean;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  variant = 'filled',
  size = 'md',
  shape = 'round',
  pressed,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  children,
  type = 'button',
  onPointerDown,
  ...props
}: ButtonProps) {
  const triggerRipple = useRipple();
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    triggerRipple(event);
    onPointerDown?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-pressed={pressed}
      data-pressed={pressed ? 'true' : undefined}
      onPointerDown={handlePointerDown}
      className={cn(
        'cu-btn cu-ripple-host cu-focus-ring',
        `cu-btn--${variant}`,
        `cu-btn--${size}`,
        `cu-btn--shape-${shape}`,
        pressed && 'cu-btn--pressed',
        className,
      )}
      {...props}
    >
      {loading ? <span className="cu-spinner" aria-hidden="true" /> : leadingIcon}
      {children}
      {!loading && trailingIcon}
    </button>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  pressed?: boolean;
  loading?: boolean;
  icon: ReactNode;
}

export function IconButton({
  variant = 'ghost',
  size = 'md',
  shape = 'round',
  pressed,
  loading = false,
  icon,
  disabled,
  className,
  type = 'button',
  onPointerDown,
  ...props
}: IconButtonProps) {
  const triggerRipple = useRipple();
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    triggerRipple(event);
    onPointerDown?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-pressed={pressed}
      data-pressed={pressed ? 'true' : undefined}
      onPointerDown={handlePointerDown}
      className={cn(
        'cu-btn cu-btn--icon cu-ripple-host cu-focus-ring',
        `cu-btn--${variant}`,
        `cu-btn--${size}`,
        `cu-btn--shape-${shape}`,
        pressed && 'cu-btn--pressed',
        className,
      )}
      {...props}
    >
      {loading ? <span className="cu-spinner" aria-hidden="true" /> : icon}
    </button>
  );
}
