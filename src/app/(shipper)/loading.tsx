import { CardGridSkeleton, StatCardSkeleton } from "@/components/data/loading-skeleton"
import { Skeleton } from "@/components/ui/skeleton"

export default function ShipperLoading() {
  return (
    <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
      {/* Page title skeleton */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-9 w-32" />
      </div>
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      {/* Content cards */}
      <CardGridSkeleton count={4} />
    </div>
  )
}
