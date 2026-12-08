import {
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
  useId,
} from 'react';
import { cn } from './cn.js';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailingElement?: ReactNode;
}

export function TextField({
  label,
  hint,
  error,
  leadingIcon,
  trailingElement,
  disabled,
  id,
  className,
  ...props
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const feedbackId = `${inputId}-feedback`;

  return (
    <div className={cn('cu-field', className)}>
      {label && (
        <label htmlFor={inputId} className="cu-field-label">
          {label}
        </label>
      )}
      <div
        className={cn(
          'cu-field-control',
          Boolean(error) && 'cu-field-control--error',
          disabled && 'cu-field-control--disabled',
        )}
      >
        {leadingIcon && <span className="cu-field-icon">{leadingIcon}</span>}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? feedbackId : undefined}
          className="cu-field-input"
          {...props}
        />
        {trailingElement && <span className="cu-field-icon">{trailingElement}</span>}
      </div>
      {error ? (
        <span id={feedbackId} className="cu-field-error" role="alert">
          {error}
        </span>
      ) : (
        hint && (
          <span id={feedbackId} className="cu-field-hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
}

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function TextArea({ label, hint, error, disabled, id, className, ...props }: TextAreaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const feedbackId = `${inputId}-feedback`;

  return (
    <div className={cn('cu-field', className)}>
      {label && (
        <label htmlFor={inputId} className="cu-field-label">
          {label}
        </label>
      )}
      <div
        className={cn(
          'cu-field-control',
          Boolean(error) && 'cu-field-control--error',
          disabled && 'cu-field-control--disabled',
        )}
      >
        <textarea
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? feedbackId : undefined}
          className="cu-field-textarea"
          {...props}
        />
      </div>
      {error ? (
        <span id={feedbackId} className="cu-field-error" role="alert">
          {error}
        </span>
      ) : (
        hint && (
          <span id={feedbackId} className="cu-field-hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
}
