import { Check } from 'lucide-react';
import { Switch as RadixSwitch } from 'radix-ui';
import { useId } from 'react';
import { cn } from './cn.js';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  id?: string;
  className?: string;
  'aria-label'?: string;
}

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  description,
  id,
  className,
  'aria-label': ariaLabel,
}: SwitchProps) {
  const autoId = useId();
  const switchId = id ?? autoId;

  const control = (
    <RadixSwitch.Root
      id={switchId}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={!label ? ariaLabel : undefined}
      className={cn('cu-switch-root cu-focus-ring', !label && className)}
    >
      <RadixSwitch.Thumb className="cu-switch-thumb">
        <Check className="cu-switch-thumb-icon" size={12} strokeWidth={3} aria-hidden="true" />
      </RadixSwitch.Thumb>
    </RadixSwitch.Root>
  );

  if (!label) {
    return control;
  }

  return (
    <label htmlFor={switchId} className={cn('cu-switch-row', className)}>
      {control}
      <span className="cu-switch-text">
        <span className="cu-switch-label">{label}</span>
        {description && <span className="cu-switch-description">{description}</span>}
      </span>
    </label>
  );
}
