import { cn } from "@/lib/utils";

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-2xl bg-white/[0.04] ring-1 ring-white/[0.06] animate-pulse",
        className
      )}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-8" aria-busy="true" aria-label="Loading account dashboard">
      <div className="rounded-3xl bg-[#11100e] ring-1 ring-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <SkeletonBlock className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shrink-0" />
          <div className="space-y-2.5">
            <SkeletonBlock className="h-6 w-48" />
            <SkeletonBlock className="h-4 w-56" />
            <SkeletonBlock className="h-3 w-36" />
          </div>
        </div>
        <SkeletonBlock className="h-10 w-28 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SkeletonBlock className="h-24" />
        <SkeletonBlock className="h-24" />
        <SkeletonBlock className="h-24" />
      </div>

      <div className="space-y-4">
        <SkeletonBlock className="h-12 w-full max-w-xl rounded-full" />
        <SkeletonBlock className="h-44 w-full rounded-3xl" />
        <SkeletonBlock className="h-44 w-full rounded-3xl" />
      </div>
    </div>
  );
}

export function OrdersListSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading order history">
      <SkeletonBlock className="h-40 w-full rounded-3xl" />
      <SkeletonBlock className="h-40 w-full rounded-3xl" />
    </div>
  );
}

export function AddressesGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-busy="true" aria-label="Loading saved addresses">
      <SkeletonBlock className="h-48 w-full rounded-3xl" />
      <SkeletonBlock className="h-48 w-full rounded-3xl" />
    </div>
  );
}

export function OrderConfirmationSkeleton() {
  return (
    <div className="py-20 px-4 max-w-3xl mx-auto space-y-6" aria-busy="true" aria-label="Retrieving order confirmation">
      <div className="flex flex-col items-center space-y-3">
        <SkeletonBlock className="w-20 h-20 rounded-full" />
        <SkeletonBlock className="h-9 w-72" />
        <SkeletonBlock className="h-4 w-80" />
      </div>
      <SkeletonBlock className="h-72 w-full rounded-3xl" />
    </div>
  );
}
