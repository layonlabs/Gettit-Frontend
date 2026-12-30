import { TextField } from '@/components/shared/text-field';
import { Switch } from '@/components/ui/switch';

interface PriceRowProps {
  title: string;
  layout: string;
  isOffered: boolean;
  isOn: boolean;
  canEdit: boolean;
  onSwitch: () => void;
  fields: ({ id: string; label: string; example: string; prefix?: string; suffix?: string; value: string; error?: string; onChange: (value: string) => void } | undefined)[];
}

export function PriceRow({ title, layout, isOffered, isOn, canEdit, onSwitch, fields }: PriceRowProps) {
  return (
    <li className={`grid grid-cols-2 items-start gap-x-3 gap-y-2.5 px-4 py-4 md:gap-x-4 md:px-5 md:py-3.5 ${layout}`}>
      <p className="flex min-h-11 items-center font-semibold wrap-anywhere max-md:pr-2 md:min-h-12">{title}</p>
      <div className="flex min-h-11 items-center justify-end md:order-last md:min-h-12">
        {isOffered ? (
          <>
            <span aria-hidden="true" className="mr-2.5 text-[15px] font-medium">
              {isOn ? 'On' : 'Off'}
            </span>
            <Switch label={title} isOn={isOn} disabled={!canEdit} onSwitch={onSwitch} />
          </>
        ) : (
          <span className="text-[15px] text-muted-foreground">No price</span>
        )}
      </div>
      {fields.map((field, index) => {
        if (!field) return <span key={index} className="max-md:hidden" />;
        const { id, label, example, prefix, suffix, value, error, onChange } = field;
        return (
          <div key={id} className={`md:[&_label]:sr-only ${fields.length % 2 ? 'max-md:last:col-span-2' : ''}`}>
            <TextField
              id={id}
              label={label}
              aria-label={`${title}, ${label}`}
              prefix={prefix}
              action={suffix && <span className="pr-3.5 text-muted-foreground">{suffix}</span>}
              placeholder={canEdit ? example : undefined}
              inputMode={suffix ? 'numeric' : 'decimal'}
              autoComplete="off"
              maxLength={8}
              disabled={!canEdit}
              value={value}
              error={error}
              onChange={(event) => onChange(event.target.value)}
            />
          </div>
        );
      })}
    </li>
  );
}
