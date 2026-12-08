import { X } from 'lucide-react';
import { Dialog as RadixDialog } from 'radix-ui';
import type { ComponentPropsWithoutRef, HTMLAttributes } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { cn } from './cn.js';

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

export function DialogContent({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDialog.Content>) {
  const theme = useOptionalTheme();
  return (
    <RadixDialog.Portal container={theme?.portalContainer ?? undefined}>
      <RadixDialog.Overlay className="cu-dialog-overlay" />
      <RadixDialog.Content className={cn('cu-dialog-content', className)} {...props}>
        {children}
        <RadixDialog.Close className="cu-dialog-close cu-focus-ring" aria-label="Close dialog">
          <X size={18} />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export function DialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('cu-dialog-header', className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={cn('cu-dialog-title', className)} {...props} />;
}

export function DialogDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={cn('cu-dialog-description', className)} {...props} />;
}

export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('cu-dialog-footer', className)} {...props} />;
}
