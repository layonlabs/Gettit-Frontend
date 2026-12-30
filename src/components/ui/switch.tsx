import { Spinner } from './spinner';

export function SwitchTrack({ isOn, isBusy = false }: { isOn: boolean; isBusy?: boolean }) {
  return (
    <span aria-hidden="true" className={`flex h-7 w-12 shrink-0 items-center rounded-full p-0.75 transition-colors motion-reduce:transition-none ${isOn ? 'bg-success' : 'bg-input'}`}>
      <span className={`grid size-5.5 place-items-center rounded-full bg-card text-card-foreground transition-transform motion-reduce:transition-none ${isOn ? 'translate-x-5' : ''}`}>
        {isBusy && <Spinner className="size-3.5 transition-opacity delay-150 starting:opacity-0" />}
      </span>
    </span>
  );
}

interface SwitchProps {
  label: string;
  isOn: boolean;
  isBusy?: boolean;
  disabled?: boolean;
  onSwitch: () => void;
}

export function Switch({ label, isOn, isBusy = false, disabled, onSwitch }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={isOn}
      aria-busy={isBusy}
      disabled={isBusy || disabled}
      onClick={onSwitch}
      className="flex min-h-11 shrink-0 cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed"
    >
      <SwitchTrack isOn={isOn} isBusy={isBusy} />
    </button>
  );
}
