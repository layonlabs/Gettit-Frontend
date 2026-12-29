import { Check } from 'lucide-react';
import { TimelineItem } from '@/components/ui/timeline-item';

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
          <TimelineItem
            key={step.title}
            mark={isDone ? <Check className="size-4" /> : index + 1}
            markStyle={isDone ? 'bg-success text-success-foreground' : isCurrent ? 'bg-scene-accent text-scene-ink' : 'border border-input text-muted-foreground'}
            isCurrent={isCurrent}
            className={isAcross ? ACROSS : ''}
          >
            <div className={`min-w-0 pt-0.5 ${isAcross ? 'xl:pr-4' : ''}`}>
              <p className={isDone || isCurrent ? 'font-semibold' : 'font-medium text-muted-foreground'}>
                {step.title}
                {isDone && <span className="sr-only"> done</span>}
              </p>
              {step.text && <p className="text-[15px] wrap-anywhere text-muted-foreground">{step.text}</p>}
            </div>
          </TimelineItem>
        );
      })}
    </ol>
  );
}
