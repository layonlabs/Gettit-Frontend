import { Skeleton } from './skeleton';

const CARD = 'rounded-md bg-card shadow-sm';

const OUTLINED = 'rounded-md border bg-card';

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
          <div className={`p-5 lg:p-6 ${CARD}`}>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="mt-3 h-28" />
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
    <Loading>
      <div className="mb-6 flex items-center gap-5">
        <Skeleton className="h-21 w-28 shrink-0 sm:h-24 sm:w-32" />
        <div className="grid flex-1 gap-2.5">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
      </div>
      <div className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))] lg:gap-5">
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
      </div>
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
          <div key={tile} className={`flex overflow-hidden sm:flex-col ${OUTLINED}`}>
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

export function SettingsSkeleton() {
  return (
    <Loading>
      <Skeleton className="mb-5 h-8 w-44" />
      <div className={`max-w-3xl ${OUTLINED}`}>
        <div className="flex items-center gap-4 p-4 sm:gap-5 sm:p-6">
          <Skeleton className="size-20 shrink-0 rounded-full! sm:size-24" />
          <div className="grid gap-2">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <div className="grid gap-5 border-t p-4 sm:grid-cols-2 sm:gap-x-6 sm:p-6">
          {times(3).map((field) => (
            <div key={field} className="grid gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-12" />
            </div>
          ))}
        </div>
      </div>
    </Loading>
  );
}

function NavyBoxSkeleton({ className = '' }: { className?: string }) {
  return <Skeleton className={`h-100 sm:h-72 ${className}`} />;
}

export function ShopOverviewSkeleton() {
  return (
    <Loading className="grid gap-7 lg:gap-8">
      <Skeleton className="h-9 w-80 max-w-full" />
      <NavyBoxSkeleton />
      <div className="grid gap-5 md:grid-cols-3">
        {times(3).map((step) => (
          <div key={step} className="flex gap-3 border-t-3 pt-4">
            <Skeleton className="size-7 shrink-0 rounded-full!" />
            <div className="grid flex-1 gap-2 py-1">
              <Skeleton className="h-4.5 w-24" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ))}
      </div>
      <div className="border-t pt-7">
        <Skeleton className="h-6 w-28" />
        <div className="mt-6 grid grid-cols-2 gap-5 xl:grid-cols-4">
          {times(4).map((fact) => (
            <div key={fact} className="grid gap-2">
              <Skeleton className="h-3.5 w-16" />
              <Skeleton className="h-4.5 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </Loading>
  );
}

export function ShopDetailsSkeleton() {
  return (
    <Loading>
      <Skeleton className="h-52 sm:h-84 2xl:h-105" />
      <Skeleton className="mt-6 h-9 w-3/5 sm:w-72" />
      <Skeleton className="mt-2 h-5 w-44" />
      <div className="mt-6 grid gap-x-14 gap-y-8 border-t pt-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <Skeleton className="h-7 w-24" />
          <Skeleton className="mt-4 h-56 sm:h-80" />
          <Skeleton className="mt-4 h-5 w-4/5" />
          <Skeleton className="mt-3 h-5 w-2/5" />
        </div>
        <div>
          <Skeleton className="h-7 w-32" />
          {Array.from({ length: 7 }, (_, day) => (
            <div key={day} className="mt-4 flex justify-between">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-28" />
            </div>
          ))}
        </div>
      </div>
    </Loading>
  );
}

export function ShopPricesSkeleton() {
  return (
    <Loading>
      <Skeleton className="my-3 h-5 w-24 lg:hidden" />
      <div className="mb-6 flex items-center gap-4">
        <Skeleton className="h-20 w-23 shrink-0" />
        <div className="grid flex-1 gap-2.5">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
      </div>
      <div className={`divide-y ${OUTLINED}`}>
        {times(4).map((row) => (
          <div key={row} className="grid grid-cols-2 items-center gap-3 px-4 py-4 md:grid-cols-[repeat(3,minmax(0,1fr))_6rem] md:gap-4 md:px-5 md:py-3.5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-7 w-12 justify-self-end rounded-full! md:order-last" />
            <Skeleton className="h-12" />
            <Skeleton className="h-12" />
          </div>
        ))}
      </div>
    </Loading>
  );
}

export function ShopProductsSkeleton() {
  return (
    <Loading className="grid gap-7 lg:gap-9">
      <NavyBoxSkeleton className="in-data-waiting:hidden" />
      <div>
        <Skeleton className="h-6 w-36" />
        <div className="mt-4 grid gap-3 sm:grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] sm:gap-5">
          {times(3).map((card) => (
            <div key={card} className={`grid grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden sm:grid-cols-1 ${OUTLINED}`}>
              <Skeleton className="h-full min-h-28 rounded-none! sm:h-41" />
              <div className="grid content-center gap-2.5 px-4 py-4 sm:px-5 sm:py-6">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Loading>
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
