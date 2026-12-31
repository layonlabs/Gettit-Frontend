import { CHANGE_STEPS } from '@/data/shops.data';

export function ChangeSteps() {
  return (
    <ol className="grid grid-cols-3 gap-2 text-sm">
      {CHANGE_STEPS.map((step, index) => (
        <li key={step} className={`border-t-3 pt-1.5 ${index === 0 ? 'border-scene-accent font-semibold' : 'text-muted-foreground'}`}>
          {step}
        </li>
      ))}
    </ol>
  );
}
