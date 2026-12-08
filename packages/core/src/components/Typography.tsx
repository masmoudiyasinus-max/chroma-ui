import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn.js';

export type TypographyRole =
  | 'display-large'
  | 'display-medium'
  | 'display-small'
  | 'headline-large'
  | 'headline-medium'
  | 'headline-small'
  | 'title-large'
  | 'title-medium'
  | 'title-small'
  | 'body-large'
  | 'body-medium'
  | 'body-small'
  | 'label-large'
  | 'label-medium'
  | 'label-small';

export type TypographyColor = 'default' | 'muted' | 'primary' | 'error' | 'inherit';

const DEFAULT_TAG: Record<TypographyRole, ElementType> = {
  'display-large': 'h1',
  'display-medium': 'h1',
  'display-small': 'h2',
  'headline-large': 'h2',
  'headline-medium': 'h3',
  'headline-small': 'h3',
  'title-large': 'h4',
  'title-medium': 'h5',
  'title-small': 'h6',
  'body-large': 'p',
  'body-medium': 'p',
  'body-small': 'p',
  'label-large': 'span',
  'label-medium': 'span',
  'label-small': 'span',
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyRole;
  emphasized?: boolean;
  color?: TypographyColor;
  as?: ElementType;
  children?: ReactNode;
}

export function Typography({
  variant = 'body-medium',
  emphasized = false,
  color = 'default',
  as,
  className,
  ...props
}: TypographyProps) {
  const Tag = as ?? DEFAULT_TAG[variant];
  return (
    <Tag
      className={cn(
        'cu-type',
        `cu-type--${variant}`,
        emphasized && 'cu-type--emphasized',
        color !== 'default' && `cu-type-color--${color}`,
        className,
      )}
      {...props}
    />
  );
}
