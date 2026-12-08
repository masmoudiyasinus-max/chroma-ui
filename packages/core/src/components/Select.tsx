import { Check, ChevronDown } from 'lucide-react';
import { Select as RadixSelect } from 'radix-ui';
import type { ComponentPropsWithoutRef } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { cn } from './cn.js';

export const Select = RadixSelect.Root;
export const SelectValue = RadixSelect.Value;

export function SelectTrigger({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixSelect.Trigger>) {
  return (
    <RadixSelect.Trigger className={cn('cu-select-trigger cu-focus-ring', className)} {...props}>
      {children}
      <RadixSelect.Icon>
        <ChevronDown size={16} />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
}

export function SelectContent({
  className,
  position = 'popper',
  sideOffset = 6,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixSelect.Content>) {
  const theme = useOptionalTheme();
  return (
    <RadixSelect.Portal container={theme?.portalContainer ?? undefined}>
      <RadixSelect.Content
        position={position}
        sideOffset={sideOffset}
        className={cn('cu-select-content', className)}
        {...props}
      >
        <RadixSelect.Viewport>{children}</RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixSelect.Item>) {
  return (
    <RadixSelect.Item className={cn('cu-select-item', className)} {...props}>
      <span className="cu-select-item-left">
        <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      </span>
      <RadixSelect.ItemIndicator>
        <Check size={15} />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
}
