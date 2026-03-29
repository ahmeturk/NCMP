import { Skeleton } from "@/components/ui/skeleton"

/** Skeleton matching ShipmentCard layout */
export function ShipmentCardSkeleton() {
  return (
    <div className="rounded-lg border bg-card p-4 space-y-3">
      {/* Header row: badge + ID + date */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-4 w-28" />
      </div>
      {/* Origin → Destination */}
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-6" />
        <Skeleton className="h-4 w-24" />
      </div>
      {/* Meta row: cargo type + weight */}
      <div className="flex items-center gap-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
      {/* Footer: carrier + action */}
      <div className="flex items-center justify-between pt-1 border-t">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-8 w-20 rounded-md" />
      </div>
    </div>
  )
}

/** Skeleton for a single table row */
export function TableRowSkeleton({ columns }: { columns: number }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  )
}

/** Skeleton matching StatCard layout */
export function StatCardSkeleton() {
  return (
    <div className="rounded-lg border bg-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-8 rounded-md" />
      </div>
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-3 w-32" />
    </div>
  )
}

/** Grid of N skeleton cards */
export function CardGridSkeleton({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <ShipmentCardSkeleton key={i} />
      ))}
    </div>
  )
}
