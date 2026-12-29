import { TimelineItem } from '@/components/ui/timeline-item';
import { ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import { SHOP_EVENTS } from '@/data/admin-shops.data';
import { showDateTime } from '@/lib/time.utils';
import type { AdminShop, PastDecision, ShopEvent } from '@/types/admin-shop.types';

interface ShopHistoryProps {
  shop: AdminShop;
  decisions: PastDecision[];
}

function listEvents({ shop, decisions }: ShopHistoryProps): ShopEvent[] {
  const byOwner = `${shop.owner.name} (shop owner)`;
  const firstDecision = decisions.at(-1)?.createdAt;
  const submissions = new Set([...decisions.map(({ submittedAt }) => submittedAt), shop.submittedAt]);
  const sent = [...submissions].flatMap((time) => {
    if (!time) return [];
    const isAgain = !!firstDecision && time > firstDecision;
    return { kind: isAgain ? ShopEventKind.SENT_AGAIN : ShopEventKind.SENT, time, by: byOwner };
  });
  const decided = decisions.map(({ decision, createdAt, adminName, reason }) => ({
    kind: decision === ShopStatus.APPROVED ? ShopEventKind.APPROVED : ShopEventKind.REJECTED,
    time: createdAt,
    by: `${adminName} (admin)`,
    reason,
  }));
  return [
    { kind: ShopEventKind.STARTED, time: shop.createdAt, by: byOwner },
    ...[...sent, ...decided].sort((a, b) => a.time.localeCompare(b.time)),
    ...(shop.status === ShopStatus.PENDING ? [{ kind: ShopEventKind.WAITING }] : []),
  ];
}

export function ShopHistory(props: ShopHistoryProps) {
  return (
    <>
      <h2 className="text-lg font-semibold">Approval history</h2>
      <ol className="mt-4">
        {listEvents(props).map(({ kind, time, by, reason }) => {
          const { title, text, icon: Icon, mark } = SHOP_EVENTS[kind];
          return (
            <TimelineItem key={`${kind}${time}`} mark={<Icon className="size-4" />} markStyle={mark} isCurrent={kind === ShopEventKind.WAITING}>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="font-semibold text-balance">{title}</p>
                {text && <p className="text-[15px] text-muted-foreground">{text}</p>}
                {time && (
                  <time dateTime={time} className="block text-sm text-muted-foreground tabular-nums">
                    {showDateTime(time)}
                  </time>
                )}
                {by && <p className="text-sm wrap-anywhere text-muted-foreground">{by}</p>}
                {reason && (
                  <p className="mt-2 rounded-md bg-muted px-3 py-2 text-[15px] wrap-anywhere">
                    <span className="font-medium">Reason:</span> {reason}
                  </p>
                )}
              </div>
            </TimelineItem>
          );
        })}
      </ol>
    </>
  );
}
