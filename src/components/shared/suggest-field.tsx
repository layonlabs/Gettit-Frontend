'use client';

import { Autocomplete } from '@base-ui/react/autocomplete';
import { fieldBox, FOCUS_WITHIN, OPTION, POPUP } from '@/components/ui/field-styles';
import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

interface SuggestFieldProps {
  id: string;
  label: string;
  value: string;
  suggestions: string[];
  maxLength?: number;
  placeholder?: string;
  error?: string;
  required?: boolean;
  onChange: (value: string) => void;
}

export function SuggestField({ id, label, value, suggestions, maxLength, placeholder, error, required, onChange }: SuggestFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel htmlFor={id} isRequired={required}>
        {label}
      </FieldLabel>
      <Autocomplete.Root items={suggestions} value={value} onValueChange={onChange} openOnInputClick>
        <div className={`${fieldBox(!!error)} ${FOCUS_WITHIN}`}>
          <Autocomplete.Input
            id={id}
            maxLength={maxLength}
            placeholder={placeholder}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="h-full min-w-0 flex-1 bg-transparent px-3.5 outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Autocomplete.Portal>
          <Autocomplete.Positioner sideOffset={6} className="z-50 data-empty:hidden">
            <Autocomplete.Popup className={POPUP}>
              <Autocomplete.List>
                {(suggestion: string) => (
                  <Autocomplete.Item key={suggestion} value={suggestion} className={OPTION}>
                    {suggestion}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
