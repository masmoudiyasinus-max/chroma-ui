import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn.js';

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone;
  title?: string;
  icon?: ReactNode;
}

const DEFAULT_ICONS: Record<AlertTone, ReactNode> = {
  info: <Info size={18} />,
  success: <CheckCircle2 size={18} />,
  warning: <AlertTriangle size={18} />,
  error: <XCircle size={18} />,
};

export function Alert({ tone = 'info', title, icon, className, children, ...props }: AlertProps) {
  return (
    <div role="status" className={cn('cu-alert', `cu-alert--${tone}`, className)} {...props}>
      <span style={{ flexShrink: 0, marginTop: 1 }}>{icon ?? DEFAULT_ICONS[tone]}</span>
      <div className="cu-alert-body">
        {title && <div className="cu-alert-title">{title}</div>}
        {children && <div className="cu-alert-description">{children}</div>}
      </div>
    </div>
  );
}
