import { type CSSProperties, type HTMLAttributes, type ReactNode, useRef } from 'react';
import { cn } from './cn.js';
import { type GlidingIndicatorRect, useGlidingIndicator } from './useGlidingIndicator.js';

function GlidingNavIndicator({ indicator }: { indicator: GlidingIndicatorRect }) {
  if (!indicator.ready) return null;
  return (
    <span
      aria-hidden="true"
      className={cn('cu-nav-indicator', indicator.animate && 'cu-nav-indicator--animate')}
      style={{
        transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
        width: indicator.width,
        height: indicator.height,
        borderRadius: indicator.borderRadius || undefined,
      }}
    />
  );
}

export interface NavDestination {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

/* ---------------- Top App Bar ---------------- */
export interface AppBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  variant?: 'small' | 'center' | 'medium' | 'large';
  elevated?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function AppBar({
  title,
  subtitle,
  variant = 'small',
  elevated = false,
  leading,
  trailing,
  className,
  ...props
}: AppBarProps) {
  return (
    <header
      className={cn(
        'cu-app-bar',
        `cu-app-bar--${variant}`,
        elevated && 'cu-app-bar--elevated',
        className,
      )}
      {...props}
    >
      <div className="cu-app-bar-row">
        {leading && <div className="cu-app-bar-leading">{leading}</div>}
        {(variant === 'small' || variant === 'center') && (
          <div className="cu-app-bar-title-wrap">
            <span className="cu-app-bar-title">{title}</span>
            {subtitle && <span className="cu-app-bar-subtitle">{subtitle}</span>}
          </div>
        )}
        {trailing && <div className="cu-app-bar-trailing">{trailing}</div>}
      </div>
      {(variant === 'medium' || variant === 'large') && (
        <div className="cu-app-bar-expanded">
          <div className="cu-app-bar-title">{title}</div>
          {subtitle && <div className="cu-app-bar-subtitle">{subtitle}</div>}
        </div>
      )}
    </header>
  );
}

/* ---------------- Navigation Bar ---------------- */
export interface NavigationBarProps {
  items: NavDestination[];
  activeId: string;
  onSelect: (id: string) => void;
  style?: CSSProperties;
  className?: string;
  'aria-label'?: string;
}

export function NavigationBar({
  items,
  activeId,
  onSelect,
  style,
  className,
  'aria-label': ariaLabel = 'Primary navigation',
}: NavigationBarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const indicator = useGlidingIndicator({
    containerRef: navRef,
    activeSelector: '.cu-nav-bar-item--active .cu-nav-pill',
    deps: [activeId, items.length],
  });

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      style={style}
      className={cn('cu-nav-bar', indicator.ready && 'cu-nav-bar--has-indicator', className)}
    >
      <GlidingNavIndicator indicator={indicator} />
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            aria-current={active ? 'page' : undefined}
            onClick={() => onSelect(item.id)}
            className={cn('cu-nav-bar-item cu-focus-ring', active && 'cu-nav-bar-item--active')}
          >
            <span className="cu-nav-pill">
              {item.icon}
              {item.badge !== undefined && <span className="cu-nav-badge">{item.badge}</span>}
            </span>
            <span className="cu-nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ---------------- Navigation Rail ---------------- */
export interface NavigationRailProps {
  items: NavDestination[];
  activeId: string;
  onSelect: (id: string) => void;
  header?: ReactNode;
  footer?: ReactNode;
  expanded?: boolean;
  style?: CSSProperties;
  className?: string;
  'aria-label'?: string;
}

export function NavigationRail({
  items,
  activeId,
  onSelect,
  header,
  footer,
  expanded = false,
  style,
  className,
  'aria-label': ariaLabel = 'Section navigation',
}: NavigationRailProps) {
  const itemsRef = useRef<HTMLDivElement | null>(null);
  const indicator = useGlidingIndicator({
    containerRef: itemsRef,
    activeSelector: expanded
      ? '.cu-nav-rail-item--active'
      : '.cu-nav-rail-item--active .cu-nav-pill',
    deps: [activeId, expanded, items.length],
  });

  return (
    <nav
      aria-label={ariaLabel}
      style={style}
      className={cn('cu-nav-rail', expanded && 'cu-nav-rail--expanded', className)}
    >
      {header && <div className="cu-nav-rail-header">{header}</div>}
      <div
        ref={itemsRef}
        className={cn('cu-nav-rail-items', indicator.ready && 'cu-nav-rail-items--has-indicator')}
      >
        <GlidingNavIndicator indicator={indicator} />
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
              className={cn('cu-nav-rail-item cu-focus-ring', active && 'cu-nav-rail-item--active')}
            >
              <span className="cu-nav-pill">
                {item.icon}
                {item.badge !== undefined && <span className="cu-nav-badge">{item.badge}</span>}
              </span>
              <span className="cu-nav-label">{item.label}</span>
            </button>
          );
        })}
      </div>
      {footer && <div className="cu-nav-rail-footer">{footer}</div>}
    </nav>
  );
}

/* ---------------- Navigation Drawer ---------------- */
export interface NavigationDrawerProps {
  title?: ReactNode;
  items: NavDestination[];
  activeId: string;
  onSelect: (id: string) => void;
  footer?: ReactNode;
  style?: CSSProperties;
  className?: string;
  'aria-label'?: string;
}

export function NavigationDrawer({
  title,
  items,
  activeId,
  onSelect,
  footer,
  style,
  className,
  'aria-label': ariaLabel = 'Drawer navigation',
}: NavigationDrawerProps) {
  const itemsRef = useRef<HTMLDivElement | null>(null);
  const indicator = useGlidingIndicator({
    containerRef: itemsRef,
    activeSelector: '.cu-nav-drawer-item--active',
    deps: [activeId, items.length],
  });

  return (
    <nav aria-label={ariaLabel} style={style} className={cn('cu-nav-drawer', className)}>
      {title && <div className="cu-nav-drawer-title">{title}</div>}
      <div
        ref={itemsRef}
        className={cn(
          'cu-nav-drawer-items',
          indicator.ready && 'cu-nav-drawer-items--has-indicator',
        )}
      >
        <GlidingNavIndicator indicator={indicator} />
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                'cu-nav-drawer-item cu-focus-ring',
                active && 'cu-nav-drawer-item--active',
              )}
            >
              <span className="cu-nav-drawer-left">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="cu-nav-drawer-badge">{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>
      {footer && <div className="cu-nav-drawer-footer">{footer}</div>}
    </nav>
  );
}
