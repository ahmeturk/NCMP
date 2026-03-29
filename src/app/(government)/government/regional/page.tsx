"use client"

import { useMemo } from "react"
import { MapPin, BarChart3, Package, TrendingUp } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { StatCard } from "@/components/domain/stat-card"
import { DataTable } from "@/components/data/data-table"
import { ShipmentMap } from "@/components/map/shipment-map"
import type { MapMarker } from "@/components/map/shipment-map"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import { REGIONAL_ACTIVITY } from "@/lib/mock"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts"

type RegionRow = (typeof REGIONAL_ACTIVITY)[number] & { id: string }

export default function GovernmentRegionalPage() {
  const { locale } = useI18n()

  // ─── KPI derivations ──────────────────────────────────────────────────────
  const totalActive = REGIONAL_ACTIVITY.length

  const mostActive = useMemo(
    () =>
      REGIONAL_ACTIVITY.reduce(
        (best, r) => (r.shipments > best.shipments ? r : best),
        REGIONAL_ACTIVITY[0]
      ),
    []
  )

  const totalShipments = useMemo(
    () => REGIONAL_ACTIVITY.reduce((sum, r) => sum + r.shipments, 0),
    []
  )

  const avgShipments = (totalShipments / REGIONAL_ACTIVITY.length).toFixed(1)

  // ─── Map markers ──────────────────────────────────────────────────────────
  const markers: MapMarker[] = useMemo(
    () =>
      REGIONAL_ACTIVITY.map((r, i) => ({
        id: `region-${i}`,
        lat: r.lat,
        lng: r.lng,
        label: `${locale === "ar" ? r.region : r.regionEn}: ${r.shipments} ${locale === "ar" ? "شحنة" : "shipments"}`,
        type: "checkpoint" as const,
      })),
    [locale]
  )

  // ─── Chart data ───────────────────────────────────────────────────────────
  const chartData = useMemo(
    () =>
      REGIONAL_ACTIVITY.map((r) => ({
        name: locale === "ar" ? r.region : r.regionEn,
        [locale === "ar" ? "الشحنات" : "Shipments"]: r.shipments,
        [locale === "ar" ? "نشط" : "Active"]: r.active,
        [locale === "ar" ? "مُسلَّم" : "Delivered"]: r.delivered,
      })),
    [locale]
  )

  const shipmentsKey = locale === "ar" ? "الشحنات" : "Shipments"
  const activeKey = locale === "ar" ? "نشط" : "Active"
  const deliveredKey = locale === "ar" ? "مُسلَّم" : "Delivered"

  // ─── Top 8 regions for card grid ─────────────────────────────────────────
  const top8 = useMemo(
    () =>
      [...REGIONAL_ACTIVITY]
        .sort((a, b) => b.shipments - a.shipments)
        .slice(0, 8),
    []
  )

  // ─── Table data ───────────────────────────────────────────────────────────
  const tableData: RegionRow[] = useMemo(
    () => REGIONAL_ACTIVITY.map((r, i) => ({ ...r, id: `region-${i}` })),
    []
  )

  const tableColumns = useMemo(
    () => [
      {
        key: "region" as keyof RegionRow,
        header: locale === "ar" ? "المحافظة" : "Governorate",
        cell: (row: RegionRow) =>
          locale === "ar" ? row.region : row.regionEn,
      },
      {
        key: "shipments" as keyof RegionRow,
        header: locale === "ar" ? "إجمالي الشحنات" : "Total Shipments",
        sortable: true,
        cell: (row: RegionRow) => (
          <span className="font-mono tabular-nums">{row.shipments}</span>
        ),
      },
      {
        key: "active" as keyof RegionRow,
        header: locale === "ar" ? "نشط" : "Active",
        sortable: true,
        cell: (row: RegionRow) => (
          <span className="font-mono tabular-nums text-blue-600">{row.active}</span>
        ),
      },
      {
        key: "delivered" as keyof RegionRow,
        header: locale === "ar" ? "مُسلَّم" : "Delivered",
        sortable: true,
        cell: (row: RegionRow) => (
          <span className="font-mono tabular-nums text-green-600">{row.delivered}</span>
        ),
      },
    ],
    [locale]
  )

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "النشاط الإقليمي" : "Regional Activity"}
        description={
          locale === "ar"
            ? "توزيع الشحنات حسب المحافظات السورية — قراءة فقط"
            : "Shipment distribution by Syrian governorate — read-only"
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* KPI row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "المحافظات النشطة" : "Active Regions"}
            value={totalActive}
            icon={MapPin}
          />
          <StatCard
            label={locale === "ar" ? "أكثر محافظة نشاطاً" : "Most Active Region"}
            value={locale === "ar" ? mostActive.region : mostActive.regionEn}
            icon={BarChart3}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "إجمالي الشحنات المرصودة" : "Total Shipments Tracked"}
            value={totalShipments}
            icon={Package}
          />
          <StatCard
            label={locale === "ar" ? "متوسط الشحنات للمحافظة" : "Avg Shipments per Region"}
            value={avgShipments}
            icon={TrendingUp}
          />
        </div>

        {/* Map */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              {locale === "ar"
                ? "توزيع الشحنات الجغرافي"
                : "Geographic Shipment Distribution"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentMap
              markers={markers}
              center={[34.8, 38.9]}
              zoom={6}
              height="400px"
            />
          </CardContent>
        </Card>

        {/* Chart + region cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Bar chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar"
                  ? "الشحنات حسب المحافظة"
                  : "Shipments by Governorate"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={80}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey={shipmentsKey} fill="#0d9488" radius={[0, 3, 3, 0]} />
                  <Bar dataKey={activeKey} fill="#3b82f6" radius={[0, 3, 3, 0]} />
                  <Bar dataKey={deliveredKey} fill="#22c55e" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top 8 region cards */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "أبرز المحافظات" : "Top Governorates"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {top8.map((r) => (
                  <div
                    key={r.regionEn}
                    className="rounded-lg border bg-muted/30 p-3 space-y-1.5"
                  >
                    <p className="font-semibold text-sm leading-tight">
                      {locale === "ar" ? r.region : r.regionEn}
                      {locale === "en" && (
                        <span className="text-muted-foreground font-normal">
                          {" "}/ {r.region}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-foreground font-medium tabular-nums">
                        {r.shipments}
                      </span>{" "}
                      {locale === "ar" ? "شحنة" : "shipments"}
                    </p>
                    <div className="flex gap-3 text-xs">
                      <span className="text-blue-600">
                        {r.active} {locale === "ar" ? "نشط" : "active"}
                      </span>
                      <span className="text-green-600">
                        {r.delivered} {locale === "ar" ? "مُسلَّم" : "delivered"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detail table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar"
                ? "تفاصيل النشاط حسب المحافظة"
                : "Activity Details by Governorate"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable<RegionRow>
              data={tableData}
              columns={tableColumns}
              emptyMessage={
                locale === "ar" ? "لا توجد بيانات" : "No data available"
              }
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
