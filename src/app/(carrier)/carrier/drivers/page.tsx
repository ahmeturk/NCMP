"use client"

import { useState, useMemo } from "react"
import { Users } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { DataTable } from "@/components/data/data-table"
import { StatCard } from "@/components/domain/stat-card"
import { EmptyState } from "@/components/data/empty-state"
import { useI18n } from "@/lib/i18n"
import { MOCK_DRIVERS } from "@/lib/mock"
import type { Driver } from "@/lib/types/driver"

const CARRIER_ID = "c-002"

const DRIVER_STATUS_OPTIONS: Array<{ value: Driver["status"]; ar: string; en: string }> = [
  { value: "available", ar: "متاح",      en: "Available" },
  { value: "on_trip",   ar: "في رحلة",   en: "On Trip" },
  { value: "offline",   ar: "غير متصل",  en: "Offline" },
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

export default function CarrierDriversPage() {
  const { locale } = useI18n()
  const isAr = locale === "ar"

  const [search, setSearch]         = useState("")
  const [statusFilter, setStatus]   = useState("")

  const myDrivers = useMemo(
    () => MOCK_DRIVERS.filter((d) => d.carrierId === CARRIER_ID),
    []
  )

  const availableCount = useMemo(
    () => myDrivers.filter((d) => d.status === "available").length,
    [myDrivers]
  )
  const onTripCount = useMemo(
    () => myDrivers.filter((d) => d.status === "on_trip").length,
    [myDrivers]
  )
  const offlineCount = useMemo(
    () => myDrivers.filter((d) => d.status === "offline").length,
    [myDrivers]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return myDrivers.filter((d) => {
      if (q) {
        const hit =
          d.name.toLowerCase().includes(q) ||
          d.licenseNumber.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (statusFilter && d.status !== statusFilter) return false
      return true
    })
  }, [myDrivers, search, statusFilter])

  function handleReset() {
    setSearch("")
    setStatus("")
  }

  const statusFilterOptions = DRIVER_STATUS_OPTIONS.map((o) => ({
    value: o.value,
    label: isAr ? o.ar : o.en,
  }))

  const columns = [
    {
      key: "name" as keyof Driver,
      header: isAr ? "الاسم" : "Name",
      sortable: true,
    },
    {
      key: "licenseNumber" as keyof Driver,
      header: isAr ? "رقم الرخصة" : "License",
      cell: (row: Driver) => (
        <span className="font-mono text-xs">{row.licenseNumber}</span>
      ),
    },
    {
      key: "status" as keyof Driver,
      header: isAr ? "الحالة" : "Status",
      cell: (row: Driver) => (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            DRIVER_STATUS_COLORS[row.status]
          }`}
        >
          {DRIVER_STATUS_LABELS[row.status][isAr ? "ar" : "en"]}
        </span>
      ),
    },
    {
      key: "totalTrips" as keyof Driver,
      header: isAr ? "الرحلات" : "Trips",
      sortable: true,
      cell: (row: Driver) => (
        <span>{row.totalTrips.toLocaleString()}</span>
      ),
    },
    {
      key: "rating" as keyof Driver,
      header: isAr ? "التقييم" : "Rating",
      sortable: true,
      cell: (row: Driver) => (
        <span className="text-amber-600">
          {row.rating.toFixed(1)} ★
        </span>
      ),
    },
    {
      key: "currentLocation" as keyof Driver,
      header: isAr ? "الموقع الحالي" : "Current City",
      cell: (row: Driver) => (
        <span>{row.currentLocation?.city ?? "—"}</span>
      ),
    },
  ]

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "السائقون" : "Drivers"}
        description={isAr ? "قائمة سائقي أسطولك" : "Your fleet driver roster"}
      />

      <div className="flex flex-col gap-6 p-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label={isAr ? "متاح" : "Available"}
            value={availableCount}
            icon={Users}
            variant="success"
          />
          <StatCard
            label={isAr ? "في رحلة" : "On Trip"}
            value={onTripCount}
            icon={Users}
            variant="default"
          />
          <StatCard
            label={isAr ? "غير متصل" : "Offline"}
            value={offlineCount}
            icon={Users}
          />
        </div>

        {/* Filter */}
        <FilterBar
          searchPlaceholder={isAr ? "بحث بالاسم أو رقم الرخصة…" : "Search by name or license…"}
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
          ]}
          onReset={handleReset}
          resultCount={filtered.length}
        />

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title={isAr ? "لا يوجد سائقون" : "No drivers found"}
            description={
              isAr
                ? "لا يوجد سائقون يطابقون معايير البحث"
                : "No drivers match the current filters"
            }
            action={
              search || statusFilter
                ? {
                    label: isAr ? "إعادة ضبط الفلاتر" : "Reset filters",
                    onClick: handleReset,
                  }
                : undefined
            }
          />
        ) : (
          <DataTable
            data={filtered}
            columns={columns}
            emptyMessage={isAr ? "لا يوجد سائقون" : "No drivers"}
          />
        )}
      </div>
    </div>
  )
}
