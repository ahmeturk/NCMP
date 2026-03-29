"use client"

import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import type { Shipment } from "@/lib/types/shipment"
import { cn } from "@/lib/utils"
import { StatusBadge } from "./status-badge"

interface ShipmentCardProps {
  shipment: Shipment
  onClick?: () => void
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  const day = d.getDate().toString().padStart(2, "0")
  const month = d.toLocaleString("en-GB", { month: "short" })
  const year = d.getFullYear()
  return `${day} ${month} ${year}`
}

export function ShipmentCard({ shipment, onClick }: ShipmentCardProps) {
  const { locale } = useI18n()

  const cargoDescription =
    locale === "ar" ? shipment.cargo.description : shipment.cargo.descriptionEn

  const carrierName =
    shipment.carrier
      ? shipment.carrier.name
      : locale === "ar"
      ? "غير مُعيَّن"
      : "Unassigned"

  return (
    <Card
      onClick={onClick}
      className={cn(
        "gap-0 py-0 transition-colors",
        onClick && "cursor-pointer hover:border-primary/50"
      )}
    >
      <CardContent className="flex flex-col gap-3 px-4 py-4">
        {/* Row 1: tracking number + status */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            {shipment.trackingNumber}
          </span>
          <StatusBadge status={shipment.status} />
        </div>

        {/* Row 2: origin → destination (always LTR for arrow direction) */}
        <div className="flex items-center gap-2 text-sm font-medium" dir="ltr">
          <span>{shipment.origin.city}</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span>{shipment.destination.city}</span>
        </div>

        {/* Row 3: cargo description · weight · carrier */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
          <span>{cargoDescription}</span>
          <span className="text-border">·</span>
          <span>{shipment.cargo.weight} kg</span>
          <span className="text-border">·</span>
          <span>{carrierName}</span>
        </div>

        {/* Row 4: created date + estimated delivery */}
        <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
          <span>{formatDate(shipment.createdAt)}</span>
          <span className="font-mono">{formatDate(shipment.estimatedDelivery)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
