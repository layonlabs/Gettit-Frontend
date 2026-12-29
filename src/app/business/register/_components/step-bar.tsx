import { REGISTER_STEPS } from '@/constants/shop.constants';

interface StepBarProps {
  step: number;
  reached: number;
  onSelect: (step: number) => void;
}

export function StepBar({ step, reached, onSelect }: StepBarProps) {
  return (
    <ol className="grid grid-cols-4 gap-1.5">
      {REGISTER_STEPS.map(({ key, label }, index) => (
        <li key={key}>
          <button
            type="button"
            disabled={index > reached || index === step}
            aria-current={index === step ? 'step' : undefined}
            onClick={() => onSelect(index)}
            className="w-full cursor-pointer rounded-sm pt-3 pb-1.5 text-left text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default aria-[current]:font-semibold aria-[current]:text-foreground"
          >
            <span aria-hidden="true" className={`mb-1.5 block h-1.5 rounded-full ${index <= step ? 'bg-scene-accent' : 'bg-border'}`} />
            {label}
          </button>
        </li>
      ))}
    </ol>
  );
}
