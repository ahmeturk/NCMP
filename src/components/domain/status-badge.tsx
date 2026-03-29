"use client"

import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/lib/i18n"
import type { ShipmentStatus } from "@/lib/types/shipment"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: ShipmentStatus
  size?: "sm" | "default"
}

const STATUS_LABELS: Record<ShipmentStatus, { ar: string; en: string }> = {
  pending:       { ar: "في الانتظار",          en: "Pending" },
  assigned:      { ar: "مُعيَّن",               en: "Assigned" },
  picked_up:     { ar: "تم الاستلام",           en: "Picked Up" },
  in_transit:    { ar: "في الطريق",             en: "In Transit" },
  at_checkpoint: { ar: "عند نقطة التفتيش",      en: "At Checkpoint" },
  delivered:     { ar: "تم التسليم",            en: "Delivered" },
  cancelled:     { ar: "ملغى",                  en: "Cancelled" },
  exception:     { ar: "استثناء",               en: "Exception" },
}

const STATUS_CLASSES: Record<ShipmentStatus, string> = {
  pending:       "bg-zinc-100 text-zinc-700 border-zinc-200",
  assigned:      "bg-blue-100 text-blue-700 border-blue-200",
  picked_up:     "bg-violet-100 text-violet-700 border-violet-200",
  in_transit:    "bg-amber-100 text-amber-700 border-amber-200",
  at_checkpoint: "bg-orange-100 text-orange-700 border-orange-200",
  delivered:     "bg-green-100 text-green-700 border-green-200",
  cancelled:     "bg-red-100 text-red-700 border-red-200",
  exception:     "bg-red-100 text-red-800 border-red-300 font-bold",
}

export function StatusBadge({ status, size = "default" }: StatusBadgeProps) {
  const { locale } = useI18n()
  const label = STATUS_LABELS[status][locale]

  return (
    <Badge
      variant="outline"
      className={cn(
        STATUS_CLASSES[status],
        size === "sm" && "px-1.5 py-0 text-[10px]"
      )}
    >
      {label}
    </Badge>
  )
}
