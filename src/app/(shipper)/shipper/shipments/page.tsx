"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { ShipmentCard } from "@/components/domain/shipment-card"
import { EmptyState } from "@/components/data/empty-state"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"
import type { ShipmentStatus, CargoType } from "@/lib/types/shipment"

const SHIPPER_ID = "sh-001"

const STATUS_OPTIONS: Array<{ value: ShipmentStatus; ar: string; en: string }> = [
  { value: "pending",       ar: "في الانتظار",        en: "Pending" },
  { value: "assigned",      ar: "مُعيَّن",             en: "Assigned" },
  { value: "picked_up",     ar: "تم الاستلام",         en: "Picked Up" },
  { value: "in_transit",    ar: "في الطريق",           en: "In Transit" },
  { value: "at_checkpoint", ar: "عند نقطة التفتيش",    en: "At Checkpoint" },
  { value: "delivered",     ar: "تم التسليم",          en: "Delivered" },
  { value: "cancelled",     ar: "ملغى",                en: "Cancelled" },
  { value: "exception",     ar: "استثناء",             en: "Exception" },
]

const CARGO_OPTIONS: Array<{ value: CargoType; ar: string; en: string }> = [
  { value: "general",      ar: "عام",             en: "General" },
  { value: "fragile",      ar: "قابل للكسر",       en: "Fragile" },
  { value: "refrigerated", ar: "مبرد",             en: "Refrigerated" },
  { value: "hazardous",    ar: "خطر",              en: "Hazardous" },
  { value: "documents",    ar: "وثائق",            en: "Documents" },
  { value: "electronics",  ar: "إلكترونيات",       en: "Electronics" },
]

export default function ShipperShipmentsPage() {
  const { locale } = useI18n()
  const router = useRouter()

  const [search, setSearch]         = useState("")
  const [statusFilter, setStatus]   = useState("")
  const [cargoFilter, setCargo]     = useState("")

  const myShipments = useMemo(
    () => MOCK_SHIPMENTS.filter((s) => s.shipper.id === SHIPPER_ID),
    []
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return myShipments.filter((s) => {
      if (q) {
        const hit =
          s.trackingNumber.toLowerCase().includes(q) ||
          s.origin.city.toLowerCase().includes(q) ||
          s.destination.city.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (statusFilter && s.status !== statusFilter) return false
      if (cargoFilter && s.cargo.type !== cargoFilter) return false
      return true
    })
  }, [myShipments, search, statusFilter, cargoFilter])

  function handleReset() {
    setSearch("")
    setStatus("")
    setCargo("")
  }

  const isAr = locale === "ar"

  const statusFilterOptions = STATUS_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  const cargoFilterOptions = CARGO_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "شحناتي" : "My Shipments"}
        description={
          isAr
            ? "تتبع ومتابعة جميع شحناتك"
            : "Track and manage all your shipments"
        }
        actions={
          <Button
            size="sm"
            onClick={() => router.push("/shipper/shipments/create")}
          >
            <Plus className="me-1.5 h-4 w-4" />
            {isAr ? "شحنة جديدة" : "New Shipment"}
          </Button>
        }
      />

      <div className="flex flex-col gap-6 p-6">
        <FilterBar
          searchPlaceholder={isAr ? "بحث برقم التتبع أو المدينة…" : "Search by tracking number or city…"}
          searchValue={search}
          onSearchChange={setSearch}
          filters={[
            {
              key: "status",
              placeholder: isAr ? "جميع الحالات" : "All Statuses",
              options: statusFilterOptions,
              value: statusFilter,
              onChange: setStatus,
            },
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
            title={isAr ? "لا توجد شحنات" : "No shipments found"}
            description={
              isAr
                ? "لا توجد شحنات تطابق معايير البحث"
                : "No shipments match the current filters"
            }
            action={
              search || statusFilter || cargoFilter
                ? { label: isAr ? "إعادة ضبط الفلاتر" : "Reset filters", onClick: handleReset }
                : { label: isAr ? "إنشاء شحنة" : "Create Shipment", onClick: () => router.push("/shipper/shipments/create") }
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s) => (
              <ShipmentCard
                key={s.id}
                shipment={s}
                onClick={() => router.push(`/shipper/shipments/${s.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
