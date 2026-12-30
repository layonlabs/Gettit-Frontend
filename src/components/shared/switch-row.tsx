import { Spinner } from '@/components/ui/spinner';
import { SwitchTrack } from '@/components/ui/switch';

interface SwitchRowProps {
  label: string;
  isOn: boolean;
  isBusy?: boolean;
  disabled?: boolean;
  onSwitch: () => void;
}

export function SwitchRow({ label, isOn, isBusy = false, disabled, onSwitch }: SwitchRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-busy={isBusy}
      disabled={disabled}
      onClick={onSwitch}
      className="flex min-h-13.5 w-full cursor-pointer items-center gap-3 px-5 py-1.5 text-left -outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-wait"
    >
      <span className={`min-w-0 flex-1 wrap-anywhere ${isOn ? '' : 'text-muted-foreground'}`}>{label}</span>
      {isBusy ? <Spinner className="size-4.5" /> : !isOn && <span className="text-sm font-medium text-muted-foreground">Off</span>}
      <SwitchTrack isOn={isOn} />
    </button>
  );
}
