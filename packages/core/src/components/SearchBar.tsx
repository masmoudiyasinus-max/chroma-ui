import { Search, X } from 'lucide-react';
import { type InputHTMLAttributes, type ReactNode, useState } from 'react';
import { cn } from './cn.js';

export interface SearchSuggestion {
  id: string;
  label: string;
  category?: string;
  icon?: ReactNode;
}

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmitSearch?: (value: string) => void;
  suggestions?: SearchSuggestion[];
  onSelectSuggestion?: (item: SearchSuggestion) => void;
  shortcutHint?: string;
  trailing?: ReactNode;
}

export function SearchBar({
  value: controlledValue,
  defaultValue = '',
  onChange,
  onSubmitSearch,
  suggestions = [],
  onSelectSuggestion,
  shortcutHint,
  trailing,
  placeholder = 'Search...',
  className,
  ...props
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  const value = controlledValue ?? internalValue;

  const updateValue = (next: string) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const filtered = value.trim()
    ? suggestions.filter((item) => item.label.toLowerCase().includes(value.toLowerCase()))
    : suggestions.slice(0, 5);

  const showMenu = focused && filtered.length > 0;

  return (
    <div className={cn('cu-search-wrap', className)}>
      <div className={cn('cu-search-bar', focused && 'cu-search-bar--focused')}>
        <Search size={18} className="cu-search-icon" aria-hidden="true" />
        <input
          type="search"
          value={value}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 140)}
          onChange={(e) => updateValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setFocused(false);
              onSubmitSearch?.(value);
            } else if (e.key === 'Escape') {
              setFocused(false);
            }
          }}
          className="cu-search-input"
          {...props}
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            className="cu-search-clear cu-focus-ring"
            onClick={() => {
              updateValue('');
              setFocused(false);
            }}
          >
            <X size={15} />
          </button>
        )}
        {shortcutHint && !value && <span className="cu-search-shortcut">{shortcutHint}</span>}
        {trailing}
      </div>

      {showMenu && (
        <div className="cu-search-suggestions" role="listbox" aria-label="Search suggestions">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={false}
              className="cu-search-suggestion-item"
              onMouseDown={(e) => {
                e.preventDefault();
                updateValue(item.label);
                onSelectSuggestion?.(item);
                setFocused(false);
              }}
            >
              <span className="cu-search-suggestion-left">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.category && <span className="cu-search-suggestion-cat">{item.category}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
