interface TimelineItemProps {
  mark: React.ReactNode;
  markStyle: string;
  isCurrent?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function TimelineItem({ mark, markStyle, isCurrent = false, className = '', children }: TimelineItemProps) {
  return (
    <li
      aria-current={isCurrent ? 'step' : undefined}
      className={`relative flex gap-3.5 not-last:pb-5 not-last:before:absolute not-last:before:top-8 not-last:before:bottom-1 not-last:before:left-3.25 not-last:before:w-0.5 not-last:before:bg-border ${className}`}
    >
      <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${markStyle}`}>
        {mark}
      </span>
      {children}
    </li>
  );
}
