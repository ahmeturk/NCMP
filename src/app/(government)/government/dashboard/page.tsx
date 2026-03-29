"use client"

import { PageTitle } from "@/components/layout/page-title"
import { useI18n } from "@/lib/i18n"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/domain/stat-card"
import { ShipmentMap } from "@/components/map/shipment-map"
import type { MapMarker } from "@/components/map/shipment-map"
import {
  Package,
  Truck,
  CheckCircle,
  AlertTriangle,
  Users,
  BarChart3,
  TrendingUp,
} from "lucide-react"
import {
  NATIONAL_KPIS,
  REGIONAL_ACTIVITY,
  STATUS_DISTRIBUTION,
  CARGO_TYPE_BREAKDOWN,
  getActiveShipments,
} from "@/lib/mock"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function GovernmentDashboard() {
  const { locale } = useI18n()

  const activeShipments = getActiveShipments()

  const mapMarkers: MapMarker[] = activeShipments.slice(0, 15).flatMap((s) => [
    {
      id: `${s.id}-origin`,
      lat: s.origin.lat,
      lng: s.origin.lng,
      label: `${s.trackingNumber} — ${s.origin.city}`,
      type: "origin" as const,
    },
    {
      id: `${s.id}-dest`,
      lat: s.destination.lat,
      lng: s.destination.lng,
      label: `${s.trackingNumber} — ${s.destination.city}`,
      type: "destination" as const,
    },
  ])

  const statusData = STATUS_DISTRIBUTION.map((s) => ({
    name: locale === "ar" ? s.ar : s.status,
    value: s.count,
    fill: s.color,
  }))

  const regionalData = REGIONAL_ACTIVITY.map((r) => ({
    name: locale === "ar" ? r.region : r.regionEn,
    shipments: r.shipments,
  }))

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "لوحة المراقبة الوطنية" : "National Monitoring Dashboard"}
        description={
          locale === "ar"
            ? "نظرة شاملة على حركة الشحن في سوريا — قراءة فقط"
            : "Comprehensive overview of freight movement in Syria — read-only"
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* National KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "إجمالي الشحنات" : "Total Shipments"}
            value={NATIONAL_KPIS.totalShipments}
            icon={Package}
          />
          <StatCard
            label={locale === "ar" ? "شحنات نشطة" : "Active Shipments"}
            value={NATIONAL_KPIS.activeShipments}
            icon={Truck}
            trend={{ value: 6.4, label: locale === "ar" ? "هذا الشهر" : "this month" }}
          />
          <StatCard
            label={locale === "ar" ? "معدل التسليم في الوقت" : "On-Time Rate"}
            value={`${NATIONAL_KPIS.onTimeRate}%`}
            icon={CheckCircle}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "استثناءات نشطة" : "Active Exceptions"}
            value={NATIONAL_KPIS.exceptionCount}
            icon={AlertTriangle}
            variant="destructive"
          />
        </div>

        {/* Secondary stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label={locale === "ar" ? "ناقلون مرخصون" : "Licensed Carriers"}
            value={NATIONAL_KPIS.totalCarriers}
            icon={Truck}
          />
          <StatCard
            label={locale === "ar" ? "سائقون مسجلون" : "Registered Drivers"}
            value={NATIONAL_KPIS.totalDrivers}
            icon={Users}
          />
          <StatCard
            label={locale === "ar" ? "متوسط أيام التسليم" : "Avg. Delivery Days"}
            value={NATIONAL_KPIS.avgDeliveryDays}
            icon={TrendingUp}
          />
        </div>

        {/* National map */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              {locale === "ar" ? "الخريطة الوطنية للشحن" : "National Freight Map"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ShipmentMap
              markers={mapMarkers}
              center={[34.8, 38.9]}
              zoom={6}
              height="clamp(260px, 45vw, 420px)"
            />
          </CardContent>
        </Card>

        {/* Charts row */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "توزيع حالات الشحنات" : "Shipment Status Distribution"}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-2 sm:px-6">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={75}
                    label={({ name, value }) => `${name}: ${value}`}
                    labelLine={false}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "الشحنات حسب المحافظة" : "Shipments by Governorate"}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-2 sm:px-6">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={regionalData} layout="vertical" margin={{ left: 0, right: 8 }}>
                  <XAxis type="number" tick={{ fontSize: 10 }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={locale === "ar" ? 70 : 78}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip />
                  <Bar dataKey="shipments" fill="#0d9488" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Cargo type breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar" ? "توزيع أنواع البضائع" : "Cargo Type Breakdown"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {CARGO_TYPE_BREAKDOWN.map((item) => (
                <div
                  key={item.type}
                  className="flex flex-col items-center gap-1 rounded-lg border bg-muted/30 p-3 text-center"
                >
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <p className="text-xl font-bold">{item.count}</p>
                  <p className="text-xs text-muted-foreground">
                    {locale === "ar" ? item.ar : item.type}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
