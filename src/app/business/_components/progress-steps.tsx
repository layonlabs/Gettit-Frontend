import { Check } from 'lucide-react';
import { TimelineItem } from '@/components/ui/timeline-item';

interface ProgressStepsProps {
  steps: { title: string; text?: string }[];
  current: number;
}

export function ProgressSteps({ steps, current }: ProgressStepsProps) {
  return (
    <ol>
      {steps.map((step, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        return (
          <TimelineItem
            key={step.title}
            mark={isDone ? <Check className="size-4" /> : index + 1}
            markStyle={isDone ? 'bg-success text-success-foreground' : isCurrent ? 'bg-scene-accent text-scene-ink' : 'border border-input text-muted-foreground'}
            isCurrent={isCurrent}
          >
            <div className="min-w-0 pt-0.5">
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
