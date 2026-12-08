import { type HTMLAttributes, type MouseEventHandler, type ReactNode, useRef } from 'react';
import { cn } from './cn.js';
import { useGlidingIndicator } from './useGlidingIndicator.js';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  variant?: 'standard' | 'segmented';
}

export function List({ variant = 'standard', className, style, children, ...props }: ListProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const indicator = useGlidingIndicator({
    containerRef: wrapRef,
    activeSelector: '.cu-list-row--selected',
    observeMutations: true,
    deps: [variant, children],
  });

  return (
    <div
      ref={wrapRef}
      style={style}
      className={cn(
        'cu-list-wrap',
        `cu-list-wrap--${variant}`,
        indicator.ready && 'cu-list-wrap--has-indicator',
        className,
      )}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className={cn('cu-list-indicator', indicator.animate && 'cu-list-indicator--animate')}
          style={{
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            width: indicator.width,
            height: indicator.height,
            borderRadius: indicator.borderRadius || undefined,
          }}
        />
      )}
      <ul className={cn('cu-list', `cu-list--${variant}`)} {...props}>
        {children}
      </ul>
    </div>
  );
}

export interface ListItemProps {
  headline: ReactNode;
  supportingText?: ReactNode;
  overline?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

export function ListItem({
  headline,
  supportingText,
  overline,
  leading,
  trailing,
  selected = false,
  disabled = false,
  onClick,
  className,
}: ListItemProps) {
  const inner = (
    <>
      {leading && <span className="cu-list-leading">{leading}</span>}
      <span className="cu-list-body">
        {overline && <span className="cu-list-overline">{overline}</span>}
        <span className="cu-list-headline">{headline}</span>
        {supportingText && <span className="cu-list-supporting">{supportingText}</span>}
      </span>
      {trailing && <span className="cu-list-trailing">{trailing}</span>}
    </>
  );

  return (
    <li className={cn('cu-list-row', selected && 'cu-list-row--selected', className)}>
      {onClick ? (
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          aria-current={selected ? 'true' : undefined}
          className="cu-list-item cu-list-item--interactive cu-focus-ring"
        >
          {inner}
        </button>
      ) : (
        <div className="cu-list-item">{inner}</div>
      )}
    </li>
  );
}
