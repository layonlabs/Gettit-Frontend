'use client';

import { Combobox } from '@base-ui/react/combobox';
import { Check, ChevronDown } from 'lucide-react';
import { fieldBox, FOCUS_WITHIN, OPTION, POPUP } from '@/components/ui/field-styles';
import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

interface SearchSelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  onChange: (value: string) => void;
}

export function SearchSelectField({ id, label, value, options, placeholder, error, required, onChange }: SearchSelectFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel htmlFor={id} isRequired={required}>
        {label}
      </FieldLabel>
      <Combobox.Root items={options} value={value || null} onValueChange={(next) => onChange(next ?? '')} autoHighlight>
        <Combobox.InputGroup className={`${fieldBox(!!error)} ${FOCUS_WITHIN}`}>
          <Combobox.Input
            id={id}
            placeholder={placeholder}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="h-full min-w-0 flex-1 truncate bg-transparent pl-3.5 outline-none placeholder:text-muted-foreground"
          />
          <Combobox.Trigger aria-label={`Show every ${label.toLowerCase()}`} tabIndex={-1} className="grid h-full w-10 shrink-0 cursor-pointer place-items-center text-muted-foreground">
            <ChevronDown aria-hidden="true" className="size-4.5" />
          </Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner sideOffset={6} className="z-50">
            <Combobox.Popup className={POPUP}>
              <Combobox.Empty className="px-3 py-2.5 text-muted-foreground empty:hidden">Nothing matches that.</Combobox.Empty>
              <Combobox.List>
                {(option: string) => (
                  <Combobox.Item key={option} value={option} className={OPTION}>
                    <span className="flex-1">{option}</span>
                    <Combobox.ItemIndicator>
                      <Check aria-hidden="true" className="size-4.5" />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
