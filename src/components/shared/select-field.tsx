'use client';

import { Select } from '@base-ui/react/select';
import { Check, ChevronDown } from 'lucide-react';
import { fieldBox, OPTION, POPUP } from '@/components/ui/field-styles';
import type { SelectOption } from '@/types/ui.types';
import { FieldFrame, fieldProps } from './field-frame';

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  error?: string;
  required?: boolean;
  disabled?: boolean;
  isLabelHidden?: boolean;
  isCompact?: boolean;
  onChange: (value: string) => void;
}

export function SelectField({ id, label, value, options, error, required, disabled, isLabelHidden, isCompact, onChange }: SelectFieldProps) {
  return (
    <FieldFrame id={id} label={label} error={error} required={required} isLabelHidden={isLabelHidden}>
      <Select.Root items={options} value={value} disabled={disabled} onValueChange={(next) => next && onChange(next)}>
        <Select.Trigger
          {...fieldProps({ id, error, required })}
          className={`${fieldBox(!!error)} cursor-pointer data-disabled:cursor-default data-disabled:bg-muted data-disabled:text-muted-foreground justify-between ${isCompact ? 'gap-0.5 pr-1 pl-2 max-sm:text-[15px] max-sm:tracking-tight sm:gap-2 sm:px-3' : 'gap-2 pr-3 pl-3.5'} text-left outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring`}
        >
          <Select.Value className="truncate" />
          <ChevronDown aria-hidden="true" className={`shrink-0 text-muted-foreground ${isCompact ? 'size-4' : 'size-4.5'}`} />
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
    </FieldFrame>
  );
}
