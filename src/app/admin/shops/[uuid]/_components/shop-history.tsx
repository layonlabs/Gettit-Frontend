import { TimelineItem } from '@/components/ui/timeline-item';
import { ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import { SHOP_EVENTS } from '@/data/admin-shops.data';
import { showAddress } from '@/lib/location.utils';
import { showDateTime } from '@/lib/time.utils';
import type { AdminShop, AdminShopChange, PastDecision, ShopEvent } from '@/types/admin-shop.types';

interface ShopHistoryProps {
  shop: AdminShop;
  decisions: PastDecision[];
  changes: AdminShopChange[];
}

function describeChange({ oldName, newName, oldAddress, newAddress }: AdminShopChange): { field: string; detail: string } {
  if (!oldAddress || !newAddress) return { field: 'name', detail: `${oldName} → ${newName}` };
  const [before, after] = [showAddress(oldAddress), showAddress(newAddress)];
  return { field: 'address', detail: before === after ? 'Only the pin moved' : `${before} → ${after}` };
}

function listEvents({ shop, decisions, changes }: ShopHistoryProps): ShopEvent[] {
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
  const changed = changes.map((change) => {
    const { status, adminName, rejectionReason: reason, createdAt, decidedAt } = change;
    const { field, detail } = describeChange(change);
    if (!decidedAt) return { kind: ShopEventKind.WAITING, title: `New ${field} waiting`, detail, time: createdAt, by: byOwner };
    const isApproved = status === ShopStatus.APPROVED;
    return {
      kind: isApproved ? ShopEventKind.APPROVED : ShopEventKind.REJECTED,
      title: `New ${field} ${isApproved ? 'approved' : 'rejected'}`,
      detail,
      time: decidedAt,
      by: `${adminName} (admin)`,
      reason,
    };
  });
  const isDecided = ({ kind }: ShopEvent) => kind !== ShopEventKind.WAITING;
  return [
    { kind: ShopEventKind.STARTED, time: shop.createdAt, by: byOwner },
    ...[...sent, ...decided, ...changed.filter(isDecided)].sort((a, b) => a.time.localeCompare(b.time)),
    ...(shop.status === ShopStatus.PENDING ? [{ kind: ShopEventKind.WAITING }] : []),
    ...changed.filter((change) => !isDecided(change)).reverse(),
  ];
}

export function ShopHistory(props: ShopHistoryProps) {
  return (
    <>
      <h2 className="text-lg font-semibold">History</h2>
      <ol className="mt-4">
        {listEvents(props).map(({ kind, title, detail, time, by, reason }) => {
          const { title: usualTitle, text, icon: Icon, mark } = SHOP_EVENTS[kind];
          return (
            <TimelineItem key={`${kind}${title}${time}`} mark={<Icon className="size-4" />} markStyle={mark} isCurrent={kind === ShopEventKind.WAITING}>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="font-semibold text-balance">{title ?? usualTitle}</p>
                {(detail ?? text) && <p className="text-[15px] wrap-anywhere text-muted-foreground">{detail ?? text}</p>}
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
