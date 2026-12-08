import { Tabs as RadixTabs } from 'radix-ui';
import { type ComponentPropsWithoutRef, useRef } from 'react';
import { cn } from './cn.js';
import { useGlidingIndicator } from './useGlidingIndicator.js';

export const Tabs = RadixTabs.Root;

export interface TabsListProps extends ComponentPropsWithoutRef<typeof RadixTabs.List> {
  variant?: 'pill' | 'underline';
}

export function TabsList({ variant = 'pill', className, children, ...props }: TabsListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const indicator = useGlidingIndicator({
    containerRef: listRef,
    activeSelector: "[role='tab'][data-state='active']",
    observeMutations: true,
    deps: [variant],
  });

  return (
    <RadixTabs.List
      ref={listRef}
      className={cn(
        'cu-tabs-list',
        `cu-tabs-list--${variant}`,
        indicator.ready && 'cu-tabs-list--has-indicator',
        className,
      )}
      {...props}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className={cn(
            'cu-tabs-indicator',
            `cu-tabs-indicator--${variant}`,
            indicator.animate && 'cu-tabs-indicator--animate',
          )}
          style={
            variant === 'underline'
              ? {
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: indicator.width,
                }
              : {
                  transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                  width: indicator.width,
                  height: indicator.height,
                }
          }
        />
      )}
      {children}
    </RadixTabs.List>
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixTabs.Trigger>) {
  return (
    <RadixTabs.Trigger className={cn('cu-tabs-trigger cu-focus-ring', className)} {...props} />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={cn('cu-tabs-content', className)} {...props} />;
}
