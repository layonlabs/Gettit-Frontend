import { StatusDot } from '@/components/ui/status-dot';
import { ADMIN_STATUS_TEXT } from '@/data/admin-shops.data';
import { showDate } from '@/lib/time.utils';
import type { PastDecision } from '@/types/admin-shop.types';

export function DecisionList({ title, decisions }: { title: string; decisions: PastDecision[] }) {
  return (
    <>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ol className="mt-3 grid gap-4">
        {decisions.map(({ decision, reason, createdAt, adminName }) => (
          <li key={createdAt} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5">
            <StatusDot className={`mt-2 ${ADMIN_STATUS_TEXT[decision].dot}`} />
            <div>
              <p className="font-medium">{ADMIN_STATUS_TEXT[decision].label}</p>
              {reason && <p className="text-[15px] wrap-anywhere">{reason}</p>}
              <p className="text-sm wrap-anywhere text-muted-foreground">
                {adminName}, {showDate(createdAt)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
