import { Plus } from 'lucide-react';

interface ListCardProps {
  title: string;
  hint?: string;
  addText: string;
  onAdd: () => void;
  children: React.ReactNode;
}

export function ListCard({ title, hint, addText, onAdd, children }: ListCardProps) {
  return (
    <section aria-label={title} className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm">
      <div className="border-b px-5 py-3.5">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {hint && <p className="text-[15px] text-muted-foreground">{hint}</p>}
      </div>
      <ul className="divide-y border-b">{children}</ul>
      <button
        type="button"
        onClick={onAdd}
        className="flex min-h-12.5 w-full cursor-pointer items-center gap-2 px-5 text-left font-semibold -outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Plus aria-hidden="true" className="size-4.5" />
        {addText}
      </button>
    </section>
  );
}
