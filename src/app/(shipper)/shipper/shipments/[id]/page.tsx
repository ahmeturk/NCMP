"use client"

import { useParams, useRouter } from "next/navigation"
import { Phone, ArrowLeft, ArrowRight, Package, MapPin, User, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PageTitle } from "@/components/layout/page-title"
import { StatusBadge } from "@/components/domain/status-badge"
import { ShipmentTimeline } from "@/components/domain/shipment-timeline"
import { ShipmentMap } from "@/components/map/shipment-map"
import type { MapMarker } from "@/components/map/shipment-map"
import { EmptyState } from "@/components/data/empty-state"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"

const CARGO_TYPE_LABELS: Record<string, { ar: string; en: string }> = {
  general:      { ar: "عام",          en: "General" },
  fragile:      { ar: "قابل للكسر",    en: "Fragile" },
  refrigerated: { ar: "مبرد",          en: "Refrigerated" },
  hazardous:    { ar: "خطر",           en: "Hazardous" },
  documents:    { ar: "وثائق",         en: "Documents" },
  electronics:  { ar: "إلكترونيات",    en: "Electronics" },
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  const day   = d.getDate().toString().padStart(2, "0")
  const month = d.toLocaleString("en-GB", { month: "short" })
  const year  = d.getFullYear()
  return `${day} ${month} ${year}`
}

export default function ShipmentDetailPage() {
  const params   = useParams()
  const router   = useRouter()
  const { locale } = useI18n()
  const isAr = locale === "ar"

  const shipment = MOCK_SHIPMENTS.find((s) => s.id === params.id)

  if (!shipment) {
    return (
      <div className="flex flex-col">
        <PageTitle
          title={isAr ? "تفاصيل الشحنة" : "Shipment Detail"}
          actions={
            <Button variant="outline" size="sm" onClick={() => router.push("/shipper/shipments")}>
              {isAr ? <ArrowRight className="me-1.5 h-4 w-4" /> : <ArrowLeft className="me-1.5 h-4 w-4" />}
              {isAr ? "العودة إلى الشحنات" : "Back to Shipments"}
            </Button>
          }
        />
        <div className="p-4 sm:p-6">
          <EmptyState
            title={isAr ? "الشحنة غير موجودة" : "Shipment not found"}
            description={isAr ? "لم يتم العثور على هذه الشحنة" : "This shipment does not exist or was removed"}
            action={{
              label: isAr ? "العودة إلى الشحنات" : "Back to Shipments",
              onClick: () => router.push("/shipper/shipments"),
            }}
          />
        </div>
      </div>
    )
  }

  const isActive = !["delivered", "cancelled"].includes(shipment.status)

  const originMarker: MapMarker = {
    id: "origin",
    lat: shipment.origin.lat,
    lng: shipment.origin.lng,
    label: shipment.origin.city,
    type: "origin",
  }
  const destMarker: MapMarker = {
    id: "dest",
    lat: shipment.destination.lat,
    lng: shipment.destination.lng,
    label: shipment.destination.city,
    type: "destination",
  }
  const mapCenter: [number, number] = [
    (shipment.origin.lat + shipment.destination.lat) / 2,
    (shipment.origin.lng + shipment.destination.lng) / 2,
  ]

  const cargoTypeLabel = CARGO_TYPE_LABELS[shipment.cargo.type]
    ? (isAr ? CARGO_TYPE_LABELS[shipment.cargo.type].ar : CARGO_TYPE_LABELS[shipment.cargo.type].en)
    : shipment.cargo.type

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "تفاصيل الشحنة" : "Shipment Detail"}
        actions={
          <div className="flex items-center gap-2">
            {isActive && (
              <Button size="sm" variant="outline" disabled>
                <Phone className="me-1.5 h-4 w-4" />
                {isAr ? "التواصل مع الناقل" : "Contact Carrier"}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => router.push("/shipper/shipments")}>
              {isAr ? <ArrowRight className="me-1.5 h-4 w-4" /> : <ArrowLeft className="me-1.5 h-4 w-4" />}
              {isAr ? "الشحنات" : "Shipments"}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 p-6 lg:grid-cols-3">
        {/* ── Left / Main column ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Header card */}
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-sm font-semibold text-foreground">
                  {shipment.trackingNumber}
                </span>
                <span className="text-xs text-muted-foreground">
                  {isAr ? "تاريخ الإنشاء: " : "Created: "}
                  {formatDate(shipment.createdAt)}
                </span>
              </div>
              <StatusBadge status={shipment.status} />
            </CardContent>
          </Card>

          {/* Map */}
          <ShipmentMap
            markers={[originMarker, destMarker]}
            center={mapCenter}
            zoom={7}
            height="320px"
            showRoute
          />

          {/* Timeline */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                {isAr ? "مراحل الشحنة" : "Shipment Timeline"}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <ShipmentTimeline
                timeline={shipment.timeline}
                currentStatus={shipment.status}
              />
            </CardContent>
          </Card>
        </div>

        {/* ── Right column ────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          {/* Cargo card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Package className="h-4 w-4 text-muted-foreground" />
                {isAr ? "تفاصيل البضاعة" : "Cargo Details"}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 px-4 pb-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{isAr ? "النوع" : "Type"}</span>
                <Badge variant="secondary">{cargoTypeLabel}</Badge>
              </div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-muted-foreground">{isAr ? "الوصف" : "Description"}</span>
                <span className="text-end font-medium">
                  {isAr ? shipment.cargo.description : shipment.cargo.descriptionEn}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{isAr ? "الوزن" : "Weight"}</span>
                <span className="font-mono font-medium">{shipment.cargo.weight.toLocaleString()} kg</span>
              </div>
              {shipment.cargo.volume && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{isAr ? "الحجم" : "Volume"}</span>
                  <span className="font-mono font-medium">{shipment.cargo.volume} m³</span>
                </div>
              )}
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{isAr ? "القيمة" : "Value"}</span>
                <span className="font-mono font-semibold text-foreground">
                  {shipment.value.toLocaleString()} ل.س
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Route card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                {isAr ? "المسار" : "Route"}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 px-4 pb-4 text-sm">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {isAr ? "من" : "From"}
                </span>
                <span className="font-medium">{shipment.origin.city}</span>
                <span className="text-xs text-muted-foreground">{shipment.origin.address}</span>
              </div>
              <Separator />
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {isAr ? "إلى" : "To"}
                </span>
                <span className="font-medium">{shipment.destination.city}</span>
                <span className="text-xs text-muted-foreground">{shipment.destination.address}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {isAr ? "التسليم المتوقع" : "Est. Delivery"}
                </span>
                <span className="font-mono text-xs font-medium">
                  {formatDate(shipment.estimatedDelivery)}
                </span>
              </div>
              {shipment.actualDelivery && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    {isAr ? "تاريخ التسليم الفعلي" : "Actual Delivery"}
                  </span>
                  <span className="font-mono text-xs font-medium text-green-600">
                    {formatDate(shipment.actualDelivery)}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Carrier card */}
          {shipment.carrier && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  {isAr ? "الناقل" : "Carrier"}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 px-4 pb-4 text-sm">
                <p className="font-medium">{shipment.carrier.name}</p>
                <Button size="sm" variant="outline" disabled className="w-full">
                  <Phone className="me-1.5 h-4 w-4" />
                  {isAr ? "اتصال (تجريبي)" : "Call (demo only)"}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Driver card */}
          {shipment.driver && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {isAr ? "السائق" : "Driver"}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-1 px-4 pb-4 text-sm">
                <p className="font-medium">{shipment.driver.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{shipment.driver.phone}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
