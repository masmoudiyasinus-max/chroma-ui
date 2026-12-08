import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Popover as RadixPopover } from 'radix-ui';
import { useEffect, useMemo, useState } from 'react';
import { useOptionalTheme } from '../theme/ThemeProvider.js';
import { Button, IconButton } from './Button.js';
import { cn } from './cn.js';

/* ---------------- Date Picker ---------------- */
export interface DatePickerProps {
  value?: Date | null;
  onChange?: (date: Date) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function DatePicker({
  value = null,
  onChange,
  label,
  placeholder = 'Select date',
  disabled = false,
  className,
}: DatePickerProps) {
  const theme = useOptionalTheme();
  const [open, setOpen] = useState(false);
  const initialRef = value ?? new Date();
  const [viewYear, setViewYear] = useState(initialRef.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialRef.getMonth());

  useEffect(() => {
    if (value) {
      setViewYear(value.getFullYear());
      setViewMonth(value.getMonth());
    }
  }, [value]);

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric',
      }).format(new Date(viewYear, viewMonth, 1)),
    [viewYear, viewMonth],
  );

  const days = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const formattedValue = value
    ? new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(value)
    : '';

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const today = new Date();

  return (
    <div className={cn('cu-field', className)}>
      {label && <span className="cu-field-label">{label}</span>}
      <RadixPopover.Root open={open} onOpenChange={setOpen}>
        <RadixPopover.Trigger asChild>
          <button
            type="button"
            disabled={disabled}
            className={cn(
              'cu-select-trigger cu-focus-ring',
              !formattedValue && 'cu-picker-placeholder',
            )}
          >
            <span>{formattedValue || placeholder}</span>
            <Calendar size={16} />
          </button>
        </RadixPopover.Trigger>
        <RadixPopover.Portal container={theme?.portalContainer ?? undefined}>
          <RadixPopover.Content align="start" sideOffset={6} className="cu-picker-popover">
            <div className="cu-picker-header">
              <IconButton
                size="sm"
                aria-label="Previous month"
                icon={<ChevronLeft size={16} />}
                onClick={() => shiftMonth(-1)}
              />
              <span className="cu-picker-month">{monthLabel}</span>
              <IconButton
                size="sm"
                aria-label="Next month"
                icon={<ChevronRight size={16} />}
                onClick={() => shiftMonth(1)}
              />
            </div>

            <div className="cu-calendar-grid">
              {WEEKDAYS.map((day) => (
                <span key={day} className="cu-calendar-weekday">
                  {day}
                </span>
              ))}
              {days.map((day, idx) => {
                if (day === null) {
                  return <span key={`empty-${idx}`} />;
                }
                const isSelected =
                  Boolean(value) &&
                  value?.getFullYear() === viewYear &&
                  value?.getMonth() === viewMonth &&
                  value?.getDate() === day;
                const isToday =
                  today.getFullYear() === viewYear &&
                  today.getMonth() === viewMonth &&
                  today.getDate() === day;
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={isSelected}
                    className={cn(
                      'cu-calendar-day cu-focus-ring',
                      isToday && 'cu-calendar-day--today',
                      isSelected && 'cu-calendar-day--selected',
                    )}
                    onClick={() => {
                      onChange?.(new Date(viewYear, viewMonth, day));
                      setOpen(false);
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}

/* ---------------- Time Picker ---------------- */
export interface TimePickerProps {
  value?: string; // "HH:MM" 24h
  onChange?: (time: string) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function TimePicker({
  value = '09:30',
  onChange,
  label,
  disabled = false,
  className,
}: TimePickerProps) {
  const theme = useOptionalTheme();
  const [open, setOpen] = useState(false);

  const [rawH, rawM] = value.split(':').map((n) => Number.parseInt(n, 10));
  const hour24 = Number.isNaN(rawH) ? 9 : Math.max(0, Math.min(23, rawH));
  const minute = Number.isNaN(rawM) ? 30 : Math.max(0, Math.min(59, rawM));

  const isPm = hour24 >= 12;
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  const commit = (nextH12: number, nextM: number, nextPm: boolean) => {
    const h24 = nextPm ? (nextH12 === 12 ? 12 : nextH12 + 12) : nextH12 === 12 ? 0 : nextH12;
    const formatted = `${String(h24).padStart(2, '0')}:${String(nextM).padStart(2, '0')}`;
    onChange?.(formatted);
  };

  const display = `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${isPm ? 'PM' : 'AM'}`;

  return (
    <div className={cn('cu-field', className)}>
      {label && <span className="cu-field-label">{label}</span>}
      <RadixPopover.Root open={open} onOpenChange={setOpen}>
        <RadixPopover.Trigger asChild>
          <button type="button" disabled={disabled} className="cu-select-trigger cu-focus-ring">
            <span>{display}</span>
            <Clock size={16} />
          </button>
        </RadixPopover.Trigger>
        <RadixPopover.Portal container={theme?.portalContainer ?? undefined}>
          <RadixPopover.Content align="start" sideOffset={6} className="cu-picker-popover">
            <div className="cu-time-header">Select Time</div>
            <div className="cu-time-controls">
              <div className="cu-time-box">
                <span className="cu-time-box-label">Hour</span>
                <div className="cu-time-stepper">
                  <IconButton
                    size="xs"
                    aria-label="Decrease hour"
                    icon={<ChevronLeft size={14} />}
                    onClick={() => commit(hour12 === 1 ? 12 : hour12 - 1, minute, isPm)}
                  />
                  <span className="cu-time-digit">{String(hour12).padStart(2, '0')}</span>
                  <IconButton
                    size="xs"
                    aria-label="Increase hour"
                    icon={<ChevronRight size={14} />}
                    onClick={() => commit(hour12 === 12 ? 1 : hour12 + 1, minute, isPm)}
                  />
                </div>
              </div>
              <span className="cu-time-colon">:</span>
              <div className="cu-time-box">
                <span className="cu-time-box-label">Min</span>
                <div className="cu-time-stepper">
                  <IconButton
                    size="xs"
                    aria-label="Decrease minute"
                    icon={<ChevronLeft size={14} />}
                    onClick={() => commit(hour12, (minute + 55) % 60, isPm)}
                  />
                  <span className="cu-time-digit">{String(minute).padStart(2, '0')}</span>
                  <IconButton
                    size="xs"
                    aria-label="Increase minute"
                    icon={<ChevronRight size={14} />}
                    onClick={() => commit(hour12, (minute + 5) % 60, isPm)}
                  />
                </div>
              </div>
              <div className="cu-time-ampm">
                <Button
                  size="xs"
                  variant={!isPm ? 'tonal' : 'ghost'}
                  onClick={() => commit(hour12, minute, false)}
                >
                  AM
                </Button>
                <Button
                  size="xs"
                  variant={isPm ? 'tonal' : 'ghost'}
                  onClick={() => commit(hour12, minute, true)}
                >
                  PM
                </Button>
              </div>
            </div>
          </RadixPopover.Content>
        </RadixPopover.Portal>
      </RadixPopover.Root>
    </div>
  );
}
