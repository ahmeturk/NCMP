"use client"

import { useState, useMemo } from "react"
import { Package, MapPin, Weight, DollarSign, CheckCircle } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { EmptyState } from "@/components/data/empty-state"
import { StatusBadge } from "@/components/domain/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"
import type { Shipment, CargoType } from "@/lib/types/shipment"

const CARGO_OPTIONS: Array<{ value: CargoType; ar: string; en: string }> = [
  { value: "general",      ar: "عام",           en: "General" },
  { value: "fragile",      ar: "قابل للكسر",     en: "Fragile" },
  { value: "refrigerated", ar: "مبرد",           en: "Refrigerated" },
  { value: "hazardous",    ar: "خطر",            en: "Hazardous" },
  { value: "documents",    ar: "وثائق",          en: "Documents" },
  { value: "electronics",  ar: "إلكترونيات",     en: "Electronics" },
]

const CARGO_LABELS: Record<CargoType, { ar: string; en: string }> = {
  general:      { ar: "عام",           en: "General" },
  fragile:      { ar: "قابل للكسر",     en: "Fragile" },
  refrigerated: { ar: "مبرد",           en: "Refrigerated" },
  hazardous:    { ar: "خطر",            en: "Hazardous" },
  documents:    { ar: "وثائق",          en: "Documents" },
  electronics:  { ar: "إلكترونيات",     en: "Electronics" },
}

export default function AvailableLoadsPage() {
  const { locale } = useI18n()
  const isAr = locale === "ar"

  const [search, setSearch]       = useState("")
  const [cargoFilter, setCargo]   = useState("")
  const [acceptedIds, setAccepted] = useState<string[]>([])
  const [confirmShipment, setConfirmShipment] = useState<Shipment | null>(null)
  const [successId, setSuccessId] = useState<string | null>(null)

  const availableLoads = useMemo(
    () => MOCK_SHIPMENTS.filter((s) => s.status === "pending"),
    []
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return availableLoads
      .filter((s) => !acceptedIds.includes(s.id))
      .filter((s) => {
        if (q) {
          const hit =
            s.origin.city.toLowerCase().includes(q) ||
            s.destination.city.toLowerCase().includes(q) ||
            s.cargo.description.toLowerCase().includes(q) ||
            s.cargo.descriptionEn.toLowerCase().includes(q) ||
            s.trackingNumber.toLowerCase().includes(q)
          if (!hit) return false
        }
        if (cargoFilter && s.cargo.type !== cargoFilter) return false
        return true
      })
  }, [availableLoads, acceptedIds, search, cargoFilter])

  function handleReset() {
    setSearch("")
    setCargo("")
  }

  function openConfirm(shipment: Shipment) {
    setConfirmShipment(shipment)
  }

  function handleConfirmAccept() {
    if (!confirmShipment) return
    setAccepted((prev) => [...prev, confirmShipment.id])
    setSuccessId(confirmShipment.id)
    setConfirmShipment(null)
    setTimeout(() => setSuccessId(null), 5000)
  }

  const cargoFilterOptions = CARGO_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  const acceptedShipment = successId
    ? MOCK_SHIPMENTS.find((s) => s.id === successId)
    : null

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "الأحمال المتاحة" : "Available Loads"}
        description={isAr ? "الشحنات المنتظرة لناقل" : "Shipments waiting for a carrier"}
      />

      <div className="flex flex-col gap-6 p-6">
        {/* Success alert */}
        {acceptedShipment && (
          <Alert className="border-green-200 bg-green-50 text-green-800">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription>
              {isAr
                ? `تم قبول الحمولة ${acceptedShipment.trackingNumber} بنجاح`
                : `Load ${acceptedShipment.trackingNumber} accepted successfully`}
            </AlertDescription>
          </Alert>
        )}

        <FilterBar
          searchPlaceholder={isAr ? "بحث بالمدينة أو نوع البضاعة…" : "Search by city or cargo type…"}
          searchValue={search}
          onSearchChange={setSearch}
          filters={[
            {
              key: "cargo",
              placeholder: isAr ? "جميع أنواع البضائع" : "All Cargo Types",
              options: cargoFilterOptions,
              value: cargoFilter,
              onChange: setCargo,
            },
          ]}
          onReset={handleReset}
          resultCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <EmptyState
            icon={Package}
            title={isAr ? "لا توجد أحمال متاحة" : "No available loads"}
            description={
              isAr
                ? "لا توجد شحنات تطابق معايير البحث"
                : "No shipments match the current filters"
            }
            action={
              search || cargoFilter
                ? { label: isAr ? "إعادة ضبط الفلاتر" : "Reset filters", onClick: handleReset }
                : undefined
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((shipment) => (
              <Card key={shipment.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-mono text-xs text-muted-foreground">
                        {shipment.trackingNumber}
                      </span>
                    </div>
                    <StatusBadge status={shipment.status} size="sm" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Route */}
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="font-medium">{shipment.origin.city}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="font-medium">{shipment.destination.city}</span>
                  </div>

                  {/* Cargo info */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Package className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {CARGO_LABELS[shipment.cargo.type][isAr ? "ar" : "en"]}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Weight className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {shipment.cargo.weight.toLocaleString()}{" "}
                        {isAr ? "كغ" : "kg"}
                      </span>
                    </div>
                  </div>

                  {/* Value */}
                  <div className="flex items-center gap-1.5 text-sm">
                    <DollarSign className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="font-medium">
                      {shipment.value.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isAr ? "ل.س" : "SYP"}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => openConfirm(shipment)}
                  >
                    {isAr ? "قبول الحمولة" : "Accept Load"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmShipment !== null}
        onOpenChange={(open) => { if (!open) setConfirmShipment(null) }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isAr ? "قبول الحمولة؟" : "Accept this load?"}
            </DialogTitle>
            <DialogDescription>
              {isAr
                ? "سيتم تعيينك ناقلاً لهذه الشحنة. هذه العملية لا يمكن التراجع عنها."
                : "You will be assigned as the carrier for this shipment. This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>

          {confirmShipment && (
            <div className="rounded-md border bg-muted/30 p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {isAr ? "رقم التتبع" : "Tracking"}
                </span>
                <span className="font-mono font-medium">
                  {confirmShipment.trackingNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {isAr ? "المسار" : "Route"}
                </span>
                <span>
                  {confirmShipment.origin.city} → {confirmShipment.destination.city}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {isAr ? "البضاعة" : "Cargo"}
                </span>
                <span>
                  {isAr
                    ? confirmShipment.cargo.description
                    : confirmShipment.cargo.descriptionEn}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {isAr ? "الوزن" : "Weight"}
                </span>
                <span>
                  {confirmShipment.cargo.weight.toLocaleString()}{" "}
                  {isAr ? "كغ" : "kg"}
                </span>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmShipment(null)}>
              {isAr ? "إلغاء" : "Cancel"}
            </Button>
            <Button onClick={handleConfirmAccept}>
              {isAr ? "تأكيد القبول" : "Confirm Accept"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
