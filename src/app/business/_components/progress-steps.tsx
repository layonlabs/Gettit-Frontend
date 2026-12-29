import { Check } from 'lucide-react';

interface ProgressStepsProps {
  steps: { title: string; text?: string }[];
  current: number;
  isAcross?: boolean;
}

const ACROSS =
  'xl:flex-col xl:gap-2.5 xl:not-last:pb-0 xl:not-last:before:top-3.25 xl:not-last:before:right-2 xl:not-last:before:bottom-auto xl:not-last:before:left-9 xl:not-last:before:h-0.5 xl:not-last:before:w-auto';

export function ProgressSteps({ steps, current, isAcross = false }: ProgressStepsProps) {
  return (
    <ol className={isAcross ? 'xl:grid xl:grid-cols-4' : ''}>
      {steps.map((step, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        return (
          <li
            key={step.title}
            aria-current={isCurrent ? 'step' : undefined}
            className={`relative flex gap-3.5 not-last:pb-5 not-last:before:absolute not-last:before:top-8 not-last:before:bottom-1 not-last:before:left-3.25 not-last:before:w-0.5 not-last:before:bg-border ${isAcross ? ACROSS : ''}`}
          >
            <span
              aria-hidden="true"
              className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${isDone ? 'bg-success text-success-foreground' : isCurrent ? 'bg-scene-accent text-scene-ink' : 'border border-input text-muted-foreground'}`}
            >
              {isDone ? <Check className="size-4" /> : index + 1}
            </span>
            <div className={`min-w-0 pt-0.5 ${isAcross ? 'xl:pr-4' : ''}`}>
              <p className={isDone || isCurrent ? 'font-semibold' : 'font-medium text-muted-foreground'}>
                {step.title}
                {isDone && <span className="sr-only"> done</span>}
              </p>
              {step.text && <p className="text-[15px] wrap-anywhere text-muted-foreground">{step.text}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
