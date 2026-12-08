import { RadioGroup as RadixRadioGroup } from 'radix-ui';
import { type ComponentPropsWithoutRef, useId } from 'react';
import { cn } from './cn.js';

export function RadioGroup({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof RadixRadioGroup.Root>) {
  return <RadixRadioGroup.Root className={cn('cu-radio-group', className)} {...props} />;
}

export interface RadioItemProps {
  value: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function RadioItem({ value, label, description, disabled, id, className }: RadioItemProps) {
  const autoId = useId();
  const radioId = id ?? autoId;

  const radio = (
    <RadixRadioGroup.Item
      id={radioId}
      value={value}
      disabled={disabled}
      className={cn('cu-radio-root cu-focus-ring', !label && className)}
    >
      <RadixRadioGroup.Indicator className="cu-radio-indicator" />
    </RadixRadioGroup.Item>
  );

  if (!label) {
    return radio;
  }

  return (
    <label
      htmlFor={radioId}
      className={cn('cu-switch-row', disabled && 'cu-row--disabled', className)}
    >
      {radio}
      <span className="cu-switch-text">
        <span className="cu-switch-label">{label}</span>
        {description && <span className="cu-switch-description">{description}</span>}
      </span>
    </label>
  );
}
