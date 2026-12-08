import { DropdownMenu as RadixDropdownMenu } from 'radix-ui';
import type { ComponentPropsWithoutRef } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { cn } from './cn.js';

export const DropdownMenu = RadixDropdownMenu.Root;
export const DropdownMenuTrigger = RadixDropdownMenu.Trigger;

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDropdownMenu.Content>) {
  const theme = useOptionalTheme();
  return (
    <RadixDropdownMenu.Portal container={theme?.portalContainer ?? undefined}>
      <RadixDropdownMenu.Content
        sideOffset={sideOffset}
        className={cn('cu-menu-content', className)}
        {...props}
      />
    </RadixDropdownMenu.Portal>
  );
}

export interface DropdownMenuItemProps
  extends ComponentPropsWithoutRef<typeof RadixDropdownMenu.Item> {
  danger?: boolean;
  shortcut?: string;
}

export function DropdownMenuItem({
  danger = false,
  shortcut,
  className,
  children,
  ...props
}: DropdownMenuItemProps) {
  return (
    <RadixDropdownMenu.Item
      className={cn('cu-menu-item', danger && 'cu-menu-item--danger', className)}
      {...props}
    >
      <span>{children}</span>
      {shortcut && <span className="cu-menu-shortcut">{shortcut}</span>}
    </RadixDropdownMenu.Item>
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDropdownMenu.Label>) {
  return <RadixDropdownMenu.Label className={cn('cu-menu-label', className)} {...props} />;
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator>) {
  return <RadixDropdownMenu.Separator className={cn('cu-menu-separator', className)} {...props} />;
}
