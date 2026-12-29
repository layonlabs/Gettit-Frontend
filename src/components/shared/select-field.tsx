'use client';

import { Select } from '@base-ui/react/select';
import { Check, ChevronDown } from 'lucide-react';
import { fieldBox, OPTION, POPUP } from '@/components/ui/field-styles';
import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  error?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function SelectField({ id, label, value, options, error, required, disabled, onChange }: SelectFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel htmlFor={id} isRequired={required}>
        {label}
      </FieldLabel>
      <Select.Root items={options} value={value} disabled={disabled} onValueChange={(next) => next && onChange(next)}>
        <Select.Trigger
          id={id}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldBox(!!error)} cursor-pointer data-disabled:cursor-default data-disabled:bg-muted data-disabled:text-muted-foreground justify-between gap-2 pr-3 pl-3.5 text-left outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring`}
        >
          <Select.Value className="truncate" />
          <ChevronDown aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50">
            <Select.Popup className={POPUP}>
              <Select.List>
                {options.map((option) => (
                  <Select.Item key={option.value} value={option.value} className={OPTION}>
                    <Select.ItemText className="flex-1">{option.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check aria-hidden="true" className="size-4.5" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
