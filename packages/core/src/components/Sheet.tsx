import { X } from 'lucide-react';
import { Dialog as RadixDialog } from 'radix-ui';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { cn } from './cn.js';

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

export interface SheetContentProps extends ComponentPropsWithoutRef<typeof RadixDialog.Content> {
  side?: 'bottom' | 'end' | 'start';
}

export function SheetContent({ side = 'end', className, children, ...props }: SheetContentProps) {
  const theme = useOptionalTheme();
  return (
    <RadixDialog.Portal container={theme?.portalContainer ?? undefined}>
      <RadixDialog.Overlay className="cu-dialog-overlay" />
      <RadixDialog.Content
        className={cn('cu-sheet-content', `cu-sheet-content--${side}`, className)}
        {...props}
      >
        {side === 'bottom' && <div className="cu-sheet-handle" aria-hidden="true" />}
        {children}
        <RadixDialog.Close className="cu-dialog-close cu-focus-ring" aria-label="Close sheet">
          <X size={18} />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function SheetHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('cu-dialog-header', className)} {...props} />;
}

export function SheetTitle({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={cn('cu-dialog-title', className)} {...props} />;
}

export function SheetDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={cn('cu-dialog-description', className)} {...props} />;
}
