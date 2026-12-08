import { Check, Minus } from 'lucide-react';
import { Checkbox as RadixCheckbox } from 'radix-ui';
import { useId, useState } from 'react';
import { cn } from './cn.js';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps {
  checked?: CheckedState;
  defaultChecked?: CheckedState;
  onCheckedChange?: (checked: CheckedState) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  error?: string;
  id?: string;
  className?: string;
  'aria-label'?: string;
}

export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  description,
  error,
  id,
  className,
  'aria-label': ariaLabel,
}: CheckboxProps) {
  const autoId = useId();
  const checkboxId = id ?? autoId;
  const [uncontrolledState, setUncontrolledState] = useState<CheckedState>(defaultChecked ?? false);
  const effectiveState = checked ?? uncontrolledState;

  const box = (
    <RadixCheckbox.Root
      id={checkboxId}
      checked={checked}
      defaultChecked={checked === undefined ? defaultChecked : undefined}
      onCheckedChange={(next) => {
        if (checked === undefined) setUncontrolledState(next);
        onCheckedChange?.(next);
      }}
      disabled={disabled}
      aria-label={!label ? ariaLabel : undefined}
      aria-invalid={Boolean(error) || undefined}
      className={cn(
        'cu-checkbox-root cu-focus-ring',
        Boolean(error) && 'cu-checkbox-root--error',
        !label && className,
      )}
    >
      <RadixCheckbox.Indicator className="cu-checkbox-indicator">
        {effectiveState === 'indeterminate' ? (
          <Minus size={14} strokeWidth={2.75} />
        ) : (
          <Check size={14} strokeWidth={2.75} />
        )}
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  );

  if (!label) {
    return box;
  }

  return (
    <div className={cn('cu-selection-field', className)}>
      <label htmlFor={checkboxId} className={cn('cu-switch-row', disabled && 'cu-row--disabled')}>
        {box}
        <span className="cu-switch-text">
          <span className="cu-switch-label">{label}</span>
          {description && <span className="cu-switch-description">{description}</span>}
        </span>
      </label>
      {error && (
        <span className="cu-field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
