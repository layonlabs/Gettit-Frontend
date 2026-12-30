import { SwitchRow } from '@/components/shared/switch-row';
import { TextField } from '@/components/shared/text-field';

interface PriceRowProps {
  title: string;
  isOffered: boolean;
  isOn: boolean;
  canEdit: boolean;
  onSwitch: () => void;
  fields: { id: string; label: string; prefix?: string; suffix?: string; value: string; error?: string; onChange: (value: string) => void }[];
}

export function PriceRow({ title, isOffered, isOn, canEdit, onSwitch, fields }: PriceRowProps) {
  return (
    <li className="pb-5">
      {isOffered ? (
        <SwitchRow label={title} isOn={isOn} disabled={!canEdit} onSwitch={onSwitch} />
      ) : (
        <p className="flex min-h-13.5 items-center justify-between gap-3 px-5 py-1.5">
          <span className="min-w-0 wrap-anywhere">{title}</span>
          <span className="shrink-0 text-sm text-muted-foreground">Not offered</span>
        </p>
      )}
      <div className={`grid grid-cols-2 gap-3 px-5 sm:gap-4 ${fields.length > 2 ? 'sm:grid-cols-3 max-sm:[&>:nth-child(3):last-child]:col-span-2' : ''}`}>
        {fields.map(({ id, label, prefix, suffix, value, error, onChange }) => (
          <TextField
            key={id}
            id={id}
            label={label}
            aria-label={`${title}, ${label}`}
            prefix={prefix}
            action={suffix && <span className="pr-3.5 text-muted-foreground">{suffix}</span>}
            inputMode={suffix ? 'numeric' : 'decimal'}
            autoComplete="off"
            maxLength={8}
            disabled={!canEdit}
            value={value}
            error={error}
            onChange={(event) => onChange(event.target.value)}
          />
        ))}
      </div>
    </li>
  );
}
