import { Plus } from 'lucide-react';
import { type ButtonHTMLAttributes, type PointerEvent, type ReactNode, useState } from 'react';
import { cn } from './cn.js';
import { useRipple } from './useRipple.js';

export type FABTone = 'primary' | 'secondary' | 'tertiary' | 'surface';
export type FABSize = 'sm' | 'md' | 'lg';

export interface FABProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  icon: ReactNode;
  tone?: FABTone;
  size?: FABSize;
}

export function FAB({
  icon,
  tone = 'primary',
  size = 'md',
  className,
  type = 'button',
  onPointerDown,
  ...props
}: FABProps) {
  const triggerRipple = useRipple();
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    triggerRipple(event);
    onPointerDown?.(event);
  };

  return (
    <button
      type={type}
      onPointerDown={handlePointerDown}
      className={cn(
        'cu-fab cu-ripple-host cu-focus-ring',
        `cu-fab--${tone}`,
        `cu-fab--${size}`,
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

export interface ExtendedFABProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  label: string;
  tone?: FABTone;
}

export function ExtendedFAB({
  icon,
  label,
  tone = 'primary',
  className,
  type = 'button',
  onPointerDown,
  ...props
}: ExtendedFABProps) {
  const triggerRipple = useRipple();
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    triggerRipple(event);
    onPointerDown?.(event);
  };

  return (
    <button
      type={type}
      onPointerDown={handlePointerDown}
      className={cn(
        'cu-fab cu-fab--extended cu-ripple-host cu-focus-ring',
        `cu-fab--${tone}`,
        className,
      )}
      {...props}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export interface FABMenuAction {
  id: string;
  label: string;
  icon: ReactNode;
  onSelect: () => void;
}

export interface FABMenuProps {
  actions: FABMenuAction[];
  tone?: FABTone;
  openIcon?: ReactNode;
  closeIcon?: ReactNode;
  label?: string;
  className?: string;
}

export function FABMenu({
  actions,
  tone = 'primary',
  openIcon = <Plus size={22} />,
  closeIcon,
  label = 'Quick actions',
  className,
}: FABMenuProps) {
  const [open, setOpen] = useState(false);

  const iconNode =
    closeIcon !== undefined ? (
      open ? (
        closeIcon
      ) : (
        openIcon
      )
    ) : (
      <span className={cn('cu-fab-menu-icon', open && 'cu-fab-menu-icon--open')}>{openIcon}</span>
    );

  return (
    <div className={cn('cu-fab-menu', className)}>
      {open && (
        <div className="cu-fab-menu-list" role="menu" aria-label={label}>
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              role="menuitem"
              className="cu-fab-menu-item cu-focus-ring"
              onClick={() => {
                setOpen(false);
                action.onSelect();
              }}
            >
              <span className="cu-fab-menu-item-icon">{action.icon}</span>
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      )}
      <FAB
        aria-label={label}
        aria-expanded={open}
        tone={open ? 'primary' : tone}
        className={cn('cu-fab-menu-trigger', open && 'cu-fab-menu-trigger--open')}
        icon={iconNode}
        onClick={() => setOpen((prev) => !prev)}
      />
    </div>
  );
}
