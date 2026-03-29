"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Truck } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { ShipmentCard } from "@/components/domain/shipment-card"
import { EmptyState } from "@/components/data/empty-state"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"
import type { ShipmentStatus, CargoType } from "@/lib/types/shipment"

const CARRIER_ID = "c-002"

const ACTIVE_STATUSES: ShipmentStatus[] = [
  "assigned",
  "picked_up",
  "in_transit",
  "at_checkpoint",
]

const ACTIVE_STATUS_OPTIONS: Array<{ value: ShipmentStatus; ar: string; en: string }> = [
  { value: "assigned",      ar: "مُعيَّن",           en: "Assigned" },
  { value: "picked_up",     ar: "تم الاستلام",       en: "Picked Up" },
  { value: "in_transit",    ar: "في الطريق",         en: "In Transit" },
  { value: "at_checkpoint", ar: "عند نقطة التفتيش",  en: "At Checkpoint" },
]

const CARGO_OPTIONS: Array<{ value: CargoType; ar: string; en: string }> = [
  { value: "general",      ar: "عام",           en: "General" },
  { value: "fragile",      ar: "قابل للكسر",     en: "Fragile" },
  { value: "refrigerated", ar: "مبرد",           en: "Refrigerated" },
  { value: "hazardous",    ar: "خطر",            en: "Hazardous" },
  { value: "documents",    ar: "وثائق",          en: "Documents" },
  { value: "electronics",  ar: "إلكترونيات",     en: "Electronics" },
]

function useFilterState() {
  const [search, setSearch]     = useState("")
  const [status, setStatus]     = useState("")
  const [cargo, setCargo]       = useState("")

  function reset() {
    setSearch("")
    setStatus("")
    setCargo("")
  }

  return { search, setSearch, status, setStatus, cargo, setCargo, reset }
}

interface ShipmentGridProps {
  shipments: ReturnType<typeof MOCK_SHIPMENTS.filter>
  onCardClick: (id: string) => void
  emptyTitle: string
  emptyDescription: string
  onReset?: () => void
  hasFilters: boolean
  emptyResetLabel: string
}

function ShipmentGrid({
  shipments,
  onCardClick,
  emptyTitle,
  emptyDescription,
  onReset,
  hasFilters,
  emptyResetLabel,
}: ShipmentGridProps) {
  if (shipments.length === 0) {
    return (
      <EmptyState
        icon={Truck}
        title={emptyTitle}
        description={emptyDescription}
        action={
          hasFilters && onReset
            ? { label: emptyResetLabel, onClick: onReset }
            : undefined
        }
      />
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {shipments.map((s) => (
        <ShipmentCard
          key={s.id}
          shipment={s}
          onClick={() => onCardClick(s.id)}
        />
      ))}
    </div>
  )
}

export default function CarrierShipmentsPage() {
  const { locale } = useI18n()
  const router = useRouter()
  const isAr = locale === "ar"

  const activeFilters  = useFilterState()
  const completedFilters = useFilterState()
  const allFilters     = useFilterState()

  const myShipments = useMemo(
    () => MOCK_SHIPMENTS.filter((s) => s.carrier?.id === CARRIER_ID),
    []
  )

  const activeShipments = useMemo(
    () => myShipments.filter((s) => ACTIVE_STATUSES.includes(s.status)),
    [myShipments]
  )
  const completedShipments = useMemo(
    () => myShipments.filter((s) => s.status === "delivered"),
    [myShipments]
  )

  const filteredActive = useMemo(() => {
    const q = activeFilters.search.trim().toLowerCase()
    return activeShipments.filter((s) => {
      if (q) {
        const hit =
          s.trackingNumber.toLowerCase().includes(q) ||
          s.origin.city.toLowerCase().includes(q) ||
          s.destination.city.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (activeFilters.status && s.status !== activeFilters.status) return false
      if (activeFilters.cargo && s.cargo.type !== activeFilters.cargo) return false
      return true
    })
  }, [activeShipments, activeFilters.search, activeFilters.status, activeFilters.cargo])

  const filteredCompleted = useMemo(() => {
    const q = completedFilters.search.trim().toLowerCase()
    return completedShipments.filter((s) => {
      if (q) {
        const hit =
          s.trackingNumber.toLowerCase().includes(q) ||
          s.origin.city.toLowerCase().includes(q) ||
          s.destination.city.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (completedFilters.cargo && s.cargo.type !== completedFilters.cargo) return false
      return true
    })
  }, [completedShipments, completedFilters.search, completedFilters.cargo])

  const filteredAll = useMemo(() => {
    const q = allFilters.search.trim().toLowerCase()
    return myShipments.filter((s) => {
      if (q) {
        const hit =
          s.trackingNumber.toLowerCase().includes(q) ||
          s.origin.city.toLowerCase().includes(q) ||
          s.destination.city.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (allFilters.status && s.status !== allFilters.status) return false
      if (allFilters.cargo && s.cargo.type !== allFilters.cargo) return false
      return true
    })
  }, [myShipments, allFilters.search, allFilters.status, allFilters.cargo])

  const activeStatusOptions = ACTIVE_STATUS_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  const allStatusOptions = [
    ...ACTIVE_STATUS_OPTIONS,
    { value: "delivered" as ShipmentStatus, ar: "تم التسليم", en: "Delivered" },
    { value: "cancelled" as ShipmentStatus, ar: "ملغى", en: "Cancelled" },
    { value: "exception" as ShipmentStatus, ar: "استثناء", en: "Exception" },
  ].map((o) => ({ value: o.value, label: isAr ? o.ar : o.en }))

  const cargoOptions = CARGO_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  function handleClick(id: string) {
    router.push(`/carrier/shipments/${id}`)
  }

  const noMatch       = isAr ? "لا توجد شحنات تطابق الفلاتر" : "No shipments match the current filters"
  const resetLabel    = isAr ? "إعادة ضبط الفلاتر" : "Reset filters"
  const noShipments   = isAr ? "لا توجد شحنات" : "No shipments found"

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "شحناتي" : "My Shipments"}
        description={isAr ? "إدارة ومتابعة شحناتك" : "Manage and track your shipments"}
      />

      <div className="p-4 sm:p-6">
        <Tabs defaultValue="active">
          <TabsList className="mb-6">
            <TabsTrigger value="active" className="gap-1.5">
              {isAr ? "النشطة" : "Active"}
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {activeShipments.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-1.5">
              {isAr ? "المكتملة" : "Completed"}
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {completedShipments.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="all" className="gap-1.5">
              {isAr ? "الكل" : "All"}
              <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                {myShipments.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* Active Tab */}
          <TabsContent value="active" className="space-y-6">
            <FilterBar
              searchPlaceholder={isAr ? "بحث برقم التتبع أو المدينة…" : "Search by tracking or city…"}
              searchValue={activeFilters.search}
              onSearchChange={activeFilters.setSearch}
              filters={[
                {
                  key: "status",
                  placeholder: isAr ? "جميع الحالات" : "All Statuses",
                  options: activeStatusOptions,
                  value: activeFilters.status,
                  onChange: activeFilters.setStatus,
                },
                {
                  key: "cargo",
                  placeholder: isAr ? "جميع أنواع البضائع" : "All Cargo Types",
                  options: cargoOptions,
                  value: activeFilters.cargo,
                  onChange: activeFilters.setCargo,
                },
              ]}
              onReset={activeFilters.reset}
              resultCount={filteredActive.length}
            />
            <ShipmentGrid
              shipments={filteredActive}
              onCardClick={handleClick}
              emptyTitle={
                activeFilters.search || activeFilters.status || activeFilters.cargo
                  ? noMatch
                  : isAr ? "لا توجد شحنات نشطة" : "No active shipments"
              }
              emptyDescription={
                activeFilters.search || activeFilters.status || activeFilters.cargo
                  ? ""
                  : isAr
                  ? "اقبل أحمالاً لتظهر هنا"
                  : "Accept loads to see them here"
              }
              hasFilters={!!(activeFilters.search || activeFilters.status || activeFilters.cargo)}
              onReset={activeFilters.reset}
              emptyResetLabel={resetLabel}
            />
          </TabsContent>

          {/* Completed Tab */}
          <TabsContent value="completed" className="space-y-6">
            <FilterBar
              searchPlaceholder={isAr ? "بحث برقم التتبع أو المدينة…" : "Search by tracking or city…"}
              searchValue={completedFilters.search}
              onSearchChange={completedFilters.setSearch}
              filters={[
                {
                  key: "cargo",
                  placeholder: isAr ? "جميع أنواع البضائع" : "All Cargo Types",
                  options: cargoOptions,
                  value: completedFilters.cargo,
                  onChange: completedFilters.setCargo,
                },
              ]}
              onReset={completedFilters.reset}
              resultCount={filteredCompleted.length}
            />
            <ShipmentGrid
              shipments={filteredCompleted}
              onCardClick={handleClick}
              emptyTitle={
                completedFilters.search || completedFilters.cargo
                  ? noMatch
                  : isAr ? "لا توجد شحنات مكتملة" : "No completed shipments"
              }
              emptyDescription={
                completedFilters.search || completedFilters.cargo
                  ? ""
                  : isAr
                  ? "الشحنات المسلمة ستظهر هنا"
                  : "Delivered shipments will appear here"
              }
              hasFilters={!!(completedFilters.search || completedFilters.cargo)}
              onReset={completedFilters.reset}
              emptyResetLabel={resetLabel}
            />
          </TabsContent>

          {/* All Tab */}
          <TabsContent value="all" className="space-y-6">
            <FilterBar
              searchPlaceholder={isAr ? "بحث برقم التتبع أو المدينة…" : "Search by tracking or city…"}
              searchValue={allFilters.search}
              onSearchChange={allFilters.setSearch}
              filters={[
                {
                  key: "status",
                  placeholder: isAr ? "جميع الحالات" : "All Statuses",
                  options: allStatusOptions,
                  value: allFilters.status,
                  onChange: allFilters.setStatus,
                },
                {
                  key: "cargo",
                  placeholder: isAr ? "جميع أنواع البضائع" : "All Cargo Types",
                  options: cargoOptions,
                  value: allFilters.cargo,
                  onChange: allFilters.setCargo,
                },
              ]}
              onReset={allFilters.reset}
              resultCount={filteredAll.length}
            />
            <ShipmentGrid
              shipments={filteredAll}
              onCardClick={handleClick}
              emptyTitle={
                allFilters.search || allFilters.status || allFilters.cargo
                  ? noMatch
                  : noShipments
              }
              emptyDescription=""
              hasFilters={!!(allFilters.search || allFilters.status || allFilters.cargo)}
              onReset={allFilters.reset}
              emptyResetLabel={resetLabel}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
