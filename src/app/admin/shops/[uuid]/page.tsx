import { Clock, ExternalLink, Mail, MapPin, Phone, TriangleAlert, UserRound } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SpotMap } from '@/components/address/spot-map';
import { buttonStyle } from '@/components/ui/button';
import { StatusDot } from '@/components/ui/status-dot';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { ADMIN_STATUS_TEXT } from '@/data/admin-shops.data';
import { loadShopReview } from '@/lib/admin-shops';
import { requireRole } from '@/lib/auth-guard';
import { compareAddresses, googleMapsLink, streetViewLink } from '@/lib/location.utils';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { joinFilled } from '@/lib/common.utils';
import { showClosedDays, showWeekTimes } from '@/lib/shop-hours.utils';
import { showDateTime } from '@/lib/time.utils';
import { AdminShell } from '../../_components/admin-shell';
import { ChangeReview } from './_components/change-review';
import { DecisionActions } from './_components/decision-actions';
import { ReviewPhotos } from './_components/review-photos';
import { ShopHistory } from './_components/shop-history';

interface AdminShopPageProps {
  params: Promise<{ uuid: string }>;
}

const CARD = 'rounded-md bg-card text-card-foreground shadow-sm';
const CONTACT_LINK = 'underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring';

export async function generateMetadata({ params }: AdminShopPageProps): Promise<Metadata> {
  const { shop } = await loadShopReview((await params).uuid);
  return buildPrivateMetadata(shop.name);
}

export default async function AdminShopPage({ params }: AdminShopPageProps) {
  const user = await requireRole(UserRole.ADMIN);
  const { shop, similarShops, decisions, photos, changes, sameNameShops } = await loadShopReview((await params).uuid);
  const { owner, status, week } = shop;
  const closedDays = showClosedDays(week);
  const { label, dot } = ADMIN_STATUS_TEXT[status];
  const isWaiting = status === ShopStatus.PENDING;
  const waitingChanges = changes.filter((change) => change.status === ShopStatus.PENDING).reverse();
  const isMoving = waitingChanges.some(({ newAddress }) => newAddress && compareAddresses(shop, newAddress).next.spot);
  const hasHistoryFirst = decisions.length > 0 && waitingChanges.length === 0;

  const phoneLink = (phone: string) => (
    <a href={`tel:${phone}`} className={CONTACT_LINK}>
      {showMobile(phone)}
    </a>
  );
  const groups = [
    {
      title: 'Shop',
      details: [
        { label: 'Phone', icon: Phone, value: phoneLink(shop.phone) },
        { label: 'Hours', icon: Clock, value: `${showWeekTimes(week)}; ${closedDays ? `closed on ${closedDays}` : 'open every day'}` },
      ],
    },
    {
      title: 'Owner',
      details: [
        { label: 'Name', icon: UserRound, value: owner.name },
        ...(owner.phone && owner.phone !== shop.phone ? [{ label: 'Login number', icon: Phone, value: phoneLink(owner.phone) }] : []),
        {
          label: 'Email',
          icon: Mail,
          value: (
            <a href={`mailto:${owner.email}`} className={CONTACT_LINK}>
              {owner.email}
            </a>
          ),
        },
      ],
    },
  ];

  return (
    <AdminShell user={user} shop={shop}>
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight wrap-anywhere">{shop.name}</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-muted-foreground">
            <StatusDot className={dot} />
            <span className="font-medium text-foreground">{label}</span>
            <span>
              {isWaiting ? `for approval since ${showDateTime(shop.submittedAt)}` : `on ${showDateTime(decisions[0]?.createdAt ?? shop.submittedAt)}`}
            </span>
          </p>
        </div>
        {isWaiting && <DecisionActions shop={shop} />}
      </div>

      <div className={`mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6 ${isWaiting ? 'max-lg:pb-24' : ''}`}>
        <div className="grid grid-cols-1 content-start gap-4 lg:gap-6">
          <ChangeReview shop={shop} waiting={waitingChanges} photos={photos} sameNameShops={sameNameShops} />

          {similarShops.length > 0 && (
            <section className={`flex gap-3 p-5 lg:px-6 ${CARD}`}>
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div className="min-w-0">
                <h2 className="font-semibold">Is this shop registered twice?</h2>
                <p className="text-[15px] text-muted-foreground">These have the same phone, or the same name and PIN code.</p>
                <ul className="mt-2 grid gap-1">
                  {similarShops.map((similar) => (
                    <li key={similar.uuid} className="wrap-anywhere">
                      <Link href={`${ADMIN_PATHS.shops}/${similar.uuid}`} className={`font-medium ${CONTACT_LINK}`}>
                        {similar.name}
                      </Link>
                      <span className="text-muted-foreground">
                        , {similar.area} ({ADMIN_STATUS_TEXT[similar.status].label.toLowerCase()})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <section className={`grid content-start gap-7 p-5 sm:grid-cols-2 lg:p-6 ${CARD}`}>
            {groups.map(({ title, details }) => (
              <div key={title}>
                <h2 className="text-lg font-semibold">{title}</h2>
                <dl className="mt-3 grid gap-4">
                  {details.map(({ label: name, icon: Icon, value }) => (
                    <div key={name} className="grid grid-cols-[auto_1fr] gap-x-3">
                      <Icon aria-hidden="true" className="row-span-2 mt-0.5 size-4.5 text-muted-foreground" />
                      <dt className="text-sm text-muted-foreground">{name}</dt>
                      <dd className="font-medium wrap-anywhere tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          <section className={`p-5 lg:p-6 ${CARD}`}>
            <h2 className="text-lg font-semibold">Photos</h2>
            <ReviewPhotos shopUuid={shop.uuid} photos={photos} />
          </section>

          {!isMoving && (
            <section aria-label="Location" className={`flex flex-col overflow-hidden ${CARD}`}>
              <SpotMap latitude={shop.latitude} longitude={shop.longitude} className="h-56 lg:h-96" />
              <div className="p-5 lg:p-6">
                <p className="flex gap-2.5 font-medium wrap-anywhere">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                  {joinFilled([shop.addressLine1, shop.addressLine2, shop.area, `${shop.city} ${shop.pincode}`, shop.state])}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={streetViewLink(shop)} target="_blank" rel="noreferrer" className={buttonStyle('outline', 'h-11! gap-2 px-4!')}>
                    Street View
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                  <a href={googleMapsLink(shop)} target="_blank" rel="noreferrer" className={buttonStyle('outline', 'h-11! gap-2 px-4!')}>
                    Google Maps
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </div>
            </section>
          )}
        </div>

        <section className={`self-start p-5 lg:p-6 ${hasHistoryFirst ? 'max-lg:order-first' : ''} ${CARD}`}>
          <ShopHistory shop={shop} decisions={decisions} changes={changes} />
        </section>
      </div>
    </AdminShell>
  );
}
