"use client"

import { Truck, Package, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useI18n } from "@/lib/i18n"
import type { Carrier } from "@/lib/types/carrier"
import { cn } from "@/lib/utils"

interface CarrierCardProps {
  carrier: Carrier
  onClick?: () => void
}

export function CarrierCard({ carrier, onClick }: CarrierCardProps) {
  const { locale } = useI18n()

  const displayName = locale === "ar" ? carrier.name : carrier.nameEn

  const isActive = carrier.status === "active"
  const statusLabel =
    isActive
      ? locale === "ar" ? "نشط" : "Active"
      : locale === "ar" ? "موقوف" : "Suspended"

  const regionLabel  = locale === "ar" ? "المنطقة" : "Region"
  const ratingLabel  = locale === "ar" ? "التقييم" : "Rating"
  const totalLabel   = locale === "ar" ? "إجمالي الشحنات" : "Total Shipments"
  const activeLabel  = locale === "ar" ? "شحنات نشطة" : "Active Shipments"
  const fleetLabel   = locale === "ar" ? "الأسطول" : "Fleet"
  const licenseLabel = locale === "ar" ? "رقم الترخيص" : "License"

  const fleetSummary = `${carrier.fleet.trucks + carrier.fleet.vans} (${carrier.fleet.trucks} ${locale === "ar" ? "شاحنة" : "trucks"}, ${carrier.fleet.vans} ${locale === "ar" ? "فان" : "vans"})`

  return (
    <Card
      onClick={onClick}
      className={cn(
        "gap-0 py-0 transition-colors",
        onClick && "cursor-pointer hover:border-primary/50"
      )}
    >
      <CardContent className="flex flex-col gap-3 px-4 py-4">
        {/* Header: name + status */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-foreground">{displayName}</span>
          <Badge
            variant="outline"
            className={cn(
              isActive
                ? "border-green-200 bg-green-100 text-green-700"
                : "border-red-200 bg-red-100 text-red-700"
            )}
          >
            {statusLabel}
          </Badge>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="flex flex-col gap-0.5 rounded-md bg-muted/50 px-2 py-2">
            <span className="font-semibold text-foreground">{carrier.totalShipments}</span>
            <span className="text-muted-foreground">{totalLabel}</span>
          </div>
          <div className="flex flex-col gap-0.5 rounded-md bg-muted/50 px-2 py-2">
            <span className="font-semibold text-foreground">{carrier.activeShipments}</span>
            <span className="text-muted-foreground">{activeLabel}</span>
          </div>
          <div className="flex flex-col gap-0.5 rounded-md bg-muted/50 px-2 py-2">
            <Truck className="mx-auto mb-0.5 h-3 w-3 text-muted-foreground" />
            <span className="font-semibold text-foreground">
              {carrier.fleet.trucks + carrier.fleet.vans}
            </span>
            <span className="text-muted-foreground">{fleetLabel}</span>
          </div>
        </div>

        {/* Region + Rating row */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            <span className="font-medium text-foreground">{regionLabel}: </span>
            {carrier.region}
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">
              {carrier.rating.toFixed(1)}
            </span>
          </span>
        </div>

        {/* License number */}
        <p className="font-mono text-[10px] text-muted-foreground">
          {licenseLabel}: {carrier.licenseNumber}
        </p>
      </CardContent>
    </Card>
  )
}
