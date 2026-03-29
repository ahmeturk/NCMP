"use client"

import { useState, useMemo } from "react"
import { Info } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { DataTable } from "@/components/data/data-table"
import { StatusBadge } from "@/components/domain/status-badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"
import type { Shipment, ShipmentStatus, CargoType } from "@/lib/types/shipment"

const STATUS_OPTIONS: { value: ShipmentStatus; labelAr: string; labelEn: string }[] = [
  { value: "pending",       labelAr: "في الانتظار",        labelEn: "Pending" },
  { value: "assigned",      labelAr: "مُعيَّن",             labelEn: "Assigned" },
  { value: "picked_up",     labelAr: "تم الاستلام",        labelEn: "Picked Up" },
  { value: "in_transit",    labelAr: "في الطريق",          labelEn: "In Transit" },
  { value: "at_checkpoint", labelAr: "عند نقطة التفتيش",   labelEn: "At Checkpoint" },
  { value: "delivered",     labelAr: "تم التسليم",         labelEn: "Delivered" },
  { value: "exception",     labelAr: "استثناء",            labelEn: "Exception" },
  { value: "cancelled",     labelAr: "ملغى",               labelEn: "Cancelled" },
]

const CARGO_OPTIONS: { value: CargoType; labelAr: string; labelEn: string }[] = [
  { value: "general",      labelAr: "عام",        labelEn: "General" },
  { value: "fragile",      labelAr: "هش",         labelEn: "Fragile" },
  { value: "refrigerated", labelAr: "مبرد",       labelEn: "Refrigerated" },
  { value: "hazardous",    labelAr: "خطر",        labelEn: "Hazardous" },
  { value: "documents",    labelAr: "وثائق",      labelEn: "Documents" },
  { value: "electronics",  labelAr: "إلكترونيات", labelEn: "Electronics" },
]

export default function GovernmentShipmentsPage() {
  const { locale } = useI18n()

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [cargoFilter, setCargoFilter] = useState("")

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return MOCK_SHIPMENTS.filter((s) => {
      if (statusFilter && s.status !== statusFilter) return false
      if (cargoFilter && s.cargo.type !== cargoFilter) return false
      if (q) {
        const haystack = [
          s.trackingNumber,
          s.origin.city,
          s.destination.city,
          s.shipper.name,
          s.shipper.nameEn,
        ]
          .join(" ")
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [search, statusFilter, cargoFilter])

  const columns = useMemo(
    () => [
      {
        key: "trackingNumber" as keyof Shipment,
        header: locale === "ar" ? "رقم التتبع" : "Tracking #",
        sortable: true,
        cell: (row: Shipment) => (
          <span className="font-mono text-xs">{row.trackingNumber}</span>
        ),
      },
      {
        key: "status" as keyof Shipment,
        header: locale === "ar" ? "الحالة" : "Status",
        cell: (row: Shipment) => <StatusBadge status={row.status} size="sm" />,
      },
      {
        key: "origin" as keyof Shipment,
        header: locale === "ar" ? "المصدر" : "Origin",
        sortable: true,
        cell: (row: Shipment) => row.origin.city,
      },
      {
        key: "destination" as keyof Shipment,
        header: locale === "ar" ? "الوجهة" : "Destination",
        sortable: true,
        cell: (row: Shipment) => row.destination.city,
      },
      {
        key: "shipper" as keyof Shipment,
        header: locale === "ar" ? "الشاحن" : "Shipper",
        cell: (row: Shipment) =>
          locale === "ar" ? row.shipper.name : row.shipper.nameEn,
      },
      {
        key: "carrier" as keyof Shipment,
        header: locale === "ar" ? "الناقل" : "Carrier",
        cell: (row: Shipment) =>
          row.carrier?.name ?? (locale === "ar" ? "غير مُعيَّن" : "Unassigned"),
      },
      {
        key: "cargo" as keyof Shipment,
        header: locale === "ar" ? "الوزن" : "Weight",
        sortable: true,
        cell: (row: Shipment) => `${row.cargo.weight.toLocaleString()} kg`,
      },
      {
        key: "value" as keyof Shipment,
        header: locale === "ar" ? "القيمة" : "Value",
        sortable: true,
        cell: (row: Shipment) => {
          const m = (row.value / 1_000_000).toFixed(1)
          return locale === "ar" ? `${m}م ل.س` : `${m}M SYP`
        },
      },
    ],
    [locale]
  )

  function handleReset() {
    setSearch("")
    setStatusFilter("")
    setCargoFilter("")
  }

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "مراقبة الشحنات الوطنية" : "National Shipment Oversight"}
        description={
          locale === "ar"
            ? "قراءة فقط — للمراقبة الحكومية"
            : "Read-only — for government monitoring"
        }
      />

      <div className="space-y-4 p-6">
        {/* Read-only info banner */}
        <Alert className="border-blue-200 bg-blue-50 text-blue-800">
          <Info className="h-4 w-4 shrink-0 text-blue-600" />
          <AlertDescription className="text-sm">
            {locale === "ar"
              ? "هذه الصفحة للعرض فقط. لا يمكن تعديل أي بيانات من هذه الواجهة."
              : "This view is read-only. No data can be modified from this interface."}
          </AlertDescription>
        </Alert>

        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder={
            locale === "ar"
              ? "ابحث برقم التتبع، المدينة، أو الشاحن..."
              : "Search by tracking number, city, or shipper..."
          }
          filters={[
            {
              key: "status",
              placeholder: locale === "ar" ? "كل الحالات" : "All Statuses",
              value: statusFilter,
              onChange: setStatusFilter,
              options: STATUS_OPTIONS.map((o) => ({
                value: o.value,
                label: locale === "ar" ? o.labelAr : o.labelEn,
              })),
            },
            {
              key: "cargo",
              placeholder: locale === "ar" ? "نوع البضاعة" : "Cargo Type",
              value: cargoFilter,
              onChange: setCargoFilter,
              options: CARGO_OPTIONS.map((o) => ({
                value: o.value,
                label: locale === "ar" ? o.labelAr : o.labelEn,
              })),
            },
          ]}
          onReset={handleReset}
          resultCount={filtered.length}
        />

        <DataTable<Shipment>
          data={filtered}
          columns={columns}
          emptyMessage={
            locale === "ar"
              ? "لا توجد شحنات تطابق الفلتر"
              : "No shipments match the filter"
          }
        />
      </div>
    </div>
  )
}
