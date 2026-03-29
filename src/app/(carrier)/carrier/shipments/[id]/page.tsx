"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowRight, Phone, User, Truck, Star, Lock } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { StatusBadge } from "@/components/domain/status-badge"
import { ShipmentTimeline } from "@/components/domain/shipment-timeline"
import { ShipmentMap } from "@/components/map/shipment-map"
import { EmptyState } from "@/components/data/empty-state"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS, MOCK_DRIVERS } from "@/lib/mock"
import type { MapMarker } from "@/components/map/shipment-map"
import type { ShipmentStatus } from "@/lib/types/shipment"
import type { Driver } from "@/lib/types/driver"

const CARRIER_ID = "c-002"

const ACTIVE_STATUSES: ShipmentStatus[] = [
  "assigned",
  "picked_up",
  "in_transit",
  "at_checkpoint",
]

const DRIVER_STATUS_LABELS: Record<Driver["status"], { ar: string; en: string }> = {
  available: { ar: "متاح",      en: "Available" },
  on_trip:   { ar: "في رحلة",   en: "On Trip" },
  offline:   { ar: "غير متصل",  en: "Offline" },
}

const DRIVER_STATUS_COLORS: Record<Driver["status"], string> = {
  available: "bg-green-100 text-green-700",
  on_trip:   "bg-amber-100 text-amber-700",
  offline:   "bg-zinc-100 text-zinc-600",
}

function formatDate(iso: string, locale: "ar" | "en") {
  const d = new Date(iso)
  return d.toLocaleDateString(locale === "ar" ? "ar-SY" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export default function CarrierShipmentDetailPage() {
  const { locale } = useI18n()
  const router = useRouter()
  const params = useParams()
  const isAr = locale === "ar"

  const [assignDialogOpen, setAssignDialogOpen] = useState(false)
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null)
  const [assignedDriverId, setAssignedDriverId] = useState<string | null>(null)
  const [assignSuccess, setAssignSuccess] = useState(false)

  const shipment = useMemo(
    () => MOCK_SHIPMENTS.find((s) => s.id === params.id),
    [params.id]
  )

  const availableDrivers = useMemo(
    () =>
      MOCK_DRIVERS.filter(
        (d) => d.carrierId === CARRIER_ID && d.status === "available"
      ),
    []
  )

  if (!shipment) {
    return (
      <div className="p-4 sm:p-6">
        <EmptyState
          icon={Truck}
          title={isAr ? "الشحنة غير موجودة" : "Shipment not found"}
          description={
            isAr
              ? "لم يتم العثور على هذه الشحنة"
              : "This shipment does not exist"
          }
          action={{
            label: isAr ? "العودة إلى الشحنات" : "Back to Shipments",
            onClick: () => router.push("/carrier/shipments"),
          }}
        />
      </div>
    )
  }

  const isActive = ACTIVE_STATUSES.includes(shipment.status)

  const markers: MapMarker[] = [
    {
      id: "origin",
      lat: shipment.origin.lat,
      lng: shipment.origin.lng,
      label: shipment.origin.city,
      type: "origin",
    },
    {
      id: "destination",
      lat: shipment.destination.lat,
      lng: shipment.destination.lng,
      label: shipment.destination.city,
      type: "destination",
    },
  ]

  const mapCenter: [number, number] = [
    (shipment.origin.lat + shipment.destination.lat) / 2,
    (shipment.origin.lng + shipment.destination.lng) / 2,
  ]

  // Resolve displayed driver: assigned optimistically or from data
  const displayDriver = assignedDriverId
    ? MOCK_DRIVERS.find((d) => d.id === assignedDriverId)
    : shipment.driver
    ? { ...MOCK_DRIVERS.find((d) => d.id === shipment.driver!.id), ...shipment.driver, status: "on_trip" as const }
    : null

  function handleConfirmAssign() {
    if (!selectedDriverId) return
    setAssignedDriverId(selectedDriverId)
    setAssignSuccess(true)
    setAssignDialogOpen(false)
    setSelectedDriverId(null)
    setTimeout(() => setAssignSuccess(false), 5000)
  }

  return (
    <TooltipProvider>
      <div className="flex flex-col">
        <PageTitle
          title={shipment.trackingNumber}
          description={
            isAr
              ? `${shipment.origin.city} ← ${shipment.destination.city}`
              : `${shipment.origin.city} → ${shipment.destination.city}`
          }
          actions={
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/carrier/shipments")}
              >
                <ArrowRight className="me-1.5 h-4 w-4" />
                {isAr ? "رجوع" : "Back"}
              </Button>
            </div>
          }
        />

        <div className="grid gap-6 p-6 lg:grid-cols-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header card */}
            <Card>
              <CardContent className="pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium">
                        {shipment.trackingNumber}
                      </span>
                      <StatusBadge status={shipment.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {isAr ? "أنشئت في" : "Created"}{" "}
                      {formatDate(shipment.createdAt, locale)}
                      {shipment.estimatedDelivery && (
                        <>
                          {" · "}
                          {isAr ? "التسليم المتوقع" : "Est. delivery"}{" "}
                          {formatDate(shipment.estimatedDelivery, locale)}
                        </>
                      )}
                    </p>
                  </div>

                  {isActive && (
                    <div className="flex items-center gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" disabled>
                            <Lock className="me-1.5 h-3.5 w-3.5" />
                            {isAr ? "تحديث الحالة" : "Update Status"}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {isAr ? "وضع العرض التوضيحي" : "Demo mode"}
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" disabled>
                            <Phone className="me-1.5 h-3.5 w-3.5" />
                            {isAr ? "تواصل مع الشاحن" : "Contact Shipper"}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          {isAr ? "وضع العرض التوضيحي" : "Demo mode"}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="overflow-hidden p-0">
              <ShipmentMap
                markers={markers}
                center={mapCenter}
                zoom={7}
                height="320px"
                showRoute
              />
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">
                  {isAr ? "مسار الشحنة" : "Shipment Timeline"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ShipmentTimeline
                  timeline={shipment.timeline}
                  currentStatus={shipment.status}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Cargo info */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {isAr ? "معلومات البضاعة" : "Cargo Details"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isAr ? "الوصف" : "Description"}
                  </span>
                  <span className="text-end">
                    {isAr
                      ? shipment.cargo.description
                      : shipment.cargo.descriptionEn}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isAr ? "الوزن" : "Weight"}
                  </span>
                  <span>
                    {shipment.cargo.weight.toLocaleString()}{" "}
                    {isAr ? "كغ" : "kg"}
                  </span>
                </div>
                {shipment.cargo.volume && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {isAr ? "الحجم" : "Volume"}
                    </span>
                    <span>
                      {shipment.cargo.volume} {isAr ? "م³" : "m³"}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {isAr ? "القيمة" : "Value"}
                  </span>
                  <span>
                    {shipment.value.toLocaleString()}{" "}
                    {isAr ? "ل.س" : "SYP"}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Route */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {isAr ? "المسار" : "Route"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {isAr ? "من" : "From"}
                  </p>
                  <p className="font-medium">{shipment.origin.city}</p>
                  <p className="text-xs text-muted-foreground">
                    {shipment.origin.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {isAr ? "إلى" : "To"}
                  </p>
                  <p className="font-medium">{shipment.destination.city}</p>
                  <p className="text-xs text-muted-foreground">
                    {shipment.destination.address}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Shipper info */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {isAr ? "الشاحن" : "Shipper"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span>{shipment.shipper.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="font-mono text-xs">{shipment.shipper.phone}</span>
                </div>
              </CardContent>
            </Card>

            {/* Driver assignment */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {isAr ? "السائق" : "Driver"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {assignSuccess && (
                  <p className="mb-3 text-xs text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
                    {isAr ? "تم تعيين السائق بنجاح" : "Driver assigned successfully"}
                  </p>
                )}

                {displayDriver ? (
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <span className="font-medium">{displayDriver.name}</span>
                    </div>
                    {"phone" in displayDriver && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="font-mono text-xs">
                          {(displayDriver as Driver).phone}
                        </span>
                      </div>
                    )}
                    {"status" in displayDriver && (
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          DRIVER_STATUS_COLORS[(displayDriver as Driver).status]
                        }`}
                      >
                        {
                          DRIVER_STATUS_LABELS[(displayDriver as Driver).status][
                            isAr ? "ar" : "en"
                          ]
                        }
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {isAr ? "لم يتم تعيين سائق بعد" : "No driver assigned yet"}
                    </p>
                    {isActive && (
                      <Button
                        size="sm"
                        className="w-full"
                        onClick={() => setAssignDialogOpen(true)}
                      >
                        {isAr ? "تعيين سائق" : "Assign Driver"}
                      </Button>
                    )}
                  </div>
                )}

                {/* Allow re-assignment if still active and no assignment made yet */}
                {displayDriver && isActive && !assignedDriverId && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => setAssignDialogOpen(true)}
                  >
                    {isAr ? "تغيير السائق" : "Change Driver"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Assign Driver Dialog */}
        <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {isAr ? "تعيين سائق" : "Assign Driver"}
              </DialogTitle>
              <DialogDescription>
                {isAr
                  ? "اختر سائقاً متاحاً من قائمة سائقي أسطولك"
                  : "Select an available driver from your fleet"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2 max-h-72 overflow-y-auto py-1">
              {availableDrivers.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  {isAr ? "لا يوجد سائقون متاحون" : "No available drivers"}
                </p>
              ) : (
                availableDrivers.map((driver) => (
                  <button
                    key={driver.id}
                    type="button"
                    onClick={() => setSelectedDriverId(driver.id)}
                    className={`w-full rounded-md border px-4 py-3 text-start transition-colors ${
                      selectedDriverId === driver.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-sm font-medium">{driver.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {driver.licenseNumber}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <div className="flex items-center gap-1 text-xs text-amber-600">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          <span>{driver.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {driver.totalTrips}{" "}
                          {isAr ? "رحلة" : "trips"}
                        </span>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setAssignDialogOpen(false)
                  setSelectedDriverId(null)
                }}
              >
                {isAr ? "إلغاء" : "Cancel"}
              </Button>
              <Button
                disabled={!selectedDriverId}
                onClick={handleConfirmAssign}
              >
                {isAr ? "تعيين" : "Assign"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}
