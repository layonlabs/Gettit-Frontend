'use client';

import { Autocomplete } from '@base-ui/react/autocomplete';
import { fieldBox, FOCUS_WITHIN, OPTION, POPUP } from '@/components/ui/field-styles';
import { FieldFrame, fieldProps } from './field-frame';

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
  return (
    <FieldFrame id={id} label={label} error={error} required={required}>
      <Autocomplete.Root items={suggestions} value={value} onValueChange={onChange} openOnInputClick>
        <div className={`${fieldBox(!!error)} ${FOCUS_WITHIN}`}>
          <Autocomplete.Input
            {...fieldProps({ id, error, required })}
            maxLength={maxLength}
            placeholder={placeholder}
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
    </FieldFrame>
  );
}
