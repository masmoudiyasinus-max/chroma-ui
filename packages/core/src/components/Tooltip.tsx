import { Tooltip as RadixTooltip } from 'radix-ui';
import type { ReactNode } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';

export const TooltipProvider = RadixTooltip.Provider;

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  delayDuration?: number;
}

export function Tooltip({ content, children, side = 'top', delayDuration = 250 }: TooltipProps) {
  const theme = useOptionalTheme();
  return (
    <RadixTooltip.Root delayDuration={delayDuration}>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal container={theme?.portalContainer ?? undefined}>
        <RadixTooltip.Content side={side} sideOffset={6} className="cu-tooltip-content">
          {content}
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
}
