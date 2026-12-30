import { Skeleton } from './skeleton';

const CARD = 'rounded-md bg-card shadow-sm';

const times = (amount: number) => Array.from({ length: amount }, (_, index) => index);

function Loading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Loading…</span>
      {children}
    </div>
  );
}

function HeadingSkeleton() {
  return (
    <div className="grid gap-2 py-1">
      <Skeleton className="h-6 w-36" />
      <Skeleton className="h-4 w-64 max-w-full" />
    </div>
  );
}

function TabsSkeleton() {
  return (
    <div className="mt-5 flex h-11.5 items-center gap-6 border-b border-input/40 px-1 sm:px-3">
      {times(3).map((tab) => (
        <Skeleton key={tab} className="h-5 w-24" />
      ))}
    </div>
  );
}

function DetailRowsSkeleton({ rows }: { rows: number }) {
  return times(rows).map((row) => (
    <div key={row} className="flex gap-3 py-3.5">
      <Skeleton className="size-4.5 shrink-0" />
      <div className="grid flex-1 gap-2 py-0.5">
        <Skeleton className="h-3.5 w-16" />
        <Skeleton className="h-4 w-3/5" />
      </div>
    </div>
  ));
}

export function ShopTableSkeleton() {
  return (
    <Loading className={`divide-y ${CARD}`}>
      {times(6).map((row) => (
        <div key={row} className="flex min-h-19 items-center gap-6 px-4 py-4 lg:px-6">
          <div className="grid flex-2 gap-2">
            <Skeleton className="h-4.5 w-2/3" />
            <Skeleton className="h-3.5 w-2/5" />
          </div>
          <Skeleton className="h-4 flex-1 max-lg:hidden" />
          <Skeleton className="h-4 w-24 sm:w-44" />
        </div>
      ))}
    </Loading>
  );
}

export function AdminShopsSkeleton() {
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center">
        <HeadingSkeleton />
        <Skeleton className="h-11" />
      </div>
      <TabsSkeleton />
      <div className="mt-5">
        <ShopTableSkeleton />
      </div>
    </>
  );
}

export function AdminShopSkeleton() {
  return (
    <Loading>
      <HeadingSkeleton />
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
        <div className="grid content-start gap-4 lg:gap-6">
          <div className={`grid gap-x-7 p-5 sm:grid-cols-2 lg:p-6 ${CARD}`}>
            <div>
              <Skeleton className="h-5 w-20" />
              <DetailRowsSkeleton rows={2} />
            </div>
            <div>
              <Skeleton className="h-5 w-20" />
              <DetailRowsSkeleton rows={2} />
            </div>
          </div>
          <div className={`overflow-hidden ${CARD}`}>
            <Skeleton className="h-56 rounded-none! lg:h-96" />
            <div className="p-5 lg:p-6">
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        </div>
        <div className={`self-start p-5 lg:p-6 ${CARD}`}>
          <Skeleton className="h-5 w-24" />
          <DetailRowsSkeleton rows={2} />
        </div>
      </div>
    </Loading>
  );
}

export function ProductSkeleton() {
  return (
    <Loading className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))] lg:gap-5">
      {times(3).map((card) => (
        <div key={card} className={`divide-y ${CARD}`}>
          <div className="px-5 py-4">
            <Skeleton className="h-5 w-28" />
          </div>
          {times(2).map((row) => (
            <div key={row} className="flex h-13.5 items-center justify-between px-5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-6 w-10 rounded-full!" />
            </div>
          ))}
          <div className="flex h-12.5 items-center px-5">
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      ))}
    </Loading>
  );
}

export function AdminProductsSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <TabsSkeleton />
      <div className="mt-5">
        <ProductSkeleton />
      </div>
    </>
  );
}

export function MyShopsSkeleton() {
  return (
    <Loading>
      <HeadingSkeleton />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[repeat(auto-fill,minmax(17rem,1fr))]">
        {times(4).map((tile) => (
          <div key={tile} className={`flex overflow-hidden sm:flex-col ${CARD}`}>
            <Skeleton className="w-28 shrink-0 rounded-none! sm:h-32 sm:w-full" />
            <div className="grid flex-1 gap-2.5 px-3.5 py-4 sm:p-4">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-4.5 w-4/5" />
              <Skeleton className="h-3.5 w-1/2" />
              <Skeleton className="h-3.5 w-3/5" />
            </div>
          </div>
        ))}
      </div>
    </Loading>
  );
}

export function ShopOverviewSkeleton() {
  return (
    <Loading className="grid gap-6 lg:gap-8">
      <div className={`overflow-hidden lg:flex ${CARD}`}>
        <Skeleton className="h-36 rounded-none! sm:h-52 lg:order-last lg:h-48 lg:w-80 lg:shrink-0 xl:w-96" />
        <div className="grid flex-1 gap-3 self-center p-5 lg:p-8">
          <Skeleton className="h-7 w-3/5" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
      <div>
        <Skeleton className="h-5 w-56" />
        <div className="mt-4 grid gap-3 min-[90rem]:grid-cols-3 min-[90rem]:gap-6">
          {times(3).map((step) => (
            <div key={step} className={`flex gap-3.5 p-4 lg:px-6 lg:py-5 ${CARD}`}>
              <Skeleton className="size-11 shrink-0" />
              <div className="grid flex-1 gap-2.5 py-1">
                <Skeleton className="h-4.5 w-2/5" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Loading>
  );
}

export function ShopDetailsSkeleton() {
  return (
    <Loading className="lg:grid lg:grid-cols-[minmax(0,1fr)_23.75rem] lg:gap-8">
      <div>
        <div className="flex min-h-11 items-center">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className={`mt-4 divide-y px-5 ${CARD}`}>
          <DetailRowsSkeleton rows={3} />
        </div>
      </div>
      <div className="hidden lg:block">
        <Skeleton className="mb-4 h-6 w-56" />
        <div className={`overflow-hidden ${CARD}`}>
          <Skeleton className="h-46 rounded-none!" />
          <div className="grid gap-3 p-5">
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="h-4 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </div>
    </Loading>
  );
}

export function PriceRowsSkeleton() {
  return (
    <Loading>
      <Skeleton className="mb-4 h-5 w-72 max-w-full" />
      <div className={`divide-y ${CARD}`}>
        {times(3).map((row) => (
          <div key={row} className="px-5 pb-5">
            <div className="flex h-13.5 items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-6 w-10 rounded-full!" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {times(2).map((field) => (
                <div key={field} className="grid gap-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-12" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Loading>
  );
}

export function ShopProductsSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <TabsSkeleton />
      <div className="mt-5">
        <PriceRowsSkeleton />
      </div>
    </>
  );
}

export function RegisterSkeleton() {
  return (
    <Loading className="mx-auto w-full max-w-115 flex-1 lg:pt-4">
      <div className="grid grid-cols-4 gap-1.5 pt-3">
        {times(4).map((step) => (
          <Skeleton key={step} className="h-1.5" />
        ))}
      </div>
      <Skeleton className="mt-12 h-8 w-3/5" />
      <Skeleton className="mt-3 h-4 w-4/5" />
      <div className="mt-8 grid gap-6">
        {times(2).map((field) => (
          <div key={field} className="grid gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12" />
          </div>
        ))}
        <Skeleton className="h-12" />
      </div>
    </Loading>
  );
}
