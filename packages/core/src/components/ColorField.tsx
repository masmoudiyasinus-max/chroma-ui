import { type ChangeEvent, useEffect, useId, useRef } from 'react';
import { normalizeHex } from '../theme/colorEngine.js';
import { cn } from './cn.js';
import { TextField } from './TextField.js';

const HEX_PATTERN = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export interface ColorFieldProps {
  value: string;
  onChange: (hex: string) => void;
  label?: string;
  hint?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export function ColorField({
  value,
  onChange,
  label,
  hint,
  placeholder = '#4F46E5',
  disabled = false,
  className,
  'aria-label': ariaLabel = 'Color hex value',
}: ColorFieldProps) {
  const id = useId();
  const lastValidRef = useRef(normalizeHex(value));
  const isValidInput = HEX_PATTERN.test(value.trim());
  const normalized = isValidInput ? normalizeHex(value) : lastValidRef.current;

  useEffect(() => {
    if (HEX_PATTERN.test(value.trim())) {
      lastValidRef.current = normalizeHex(value);
    }
  }, [value]);

  const handlePickerChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value.toUpperCase();
    lastValidRef.current = next;
    onChange(next);
  };

  return (
    <div className={cn('cu-field', className)}>
      {label && (
        <label htmlFor={`${id}-hex`} className="cu-field-label">
          {label}
        </label>
      )}
      <div className="cu-color-field-row">
        <label
          className={cn('cu-color-swatch cu-focus-ring', disabled && 'cu-color-swatch--disabled')}
          style={{ backgroundColor: normalized }}
          title={`Pick color (${normalized})`}
        >
          <input
            type="color"
            aria-label={label ? `${label} picker` : 'Pick color'}
            disabled={disabled}
            value={normalized}
            onChange={handlePickerChange}
            className="cu-color-native-input"
          />
        </label>
        <TextField
          id={`${id}-hex`}
          aria-label={ariaLabel}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      {hint && <span className="cu-field-hint">{hint}</span>}
    </div>
  );
}
