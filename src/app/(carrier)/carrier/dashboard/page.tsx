"use client"

import { PageTitle } from "@/components/layout/page-title"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/domain/stat-card"
import { ShipmentCard } from "@/components/domain/shipment-card"
import { ActivityFeed } from "@/components/domain/activity-feed"
import {
  Truck,
  Users,
  CheckCircle,
  ClipboardList,
  Star,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import {
  MOCK_SHIPMENTS,
  CARRIER_KPIS,
  RECENT_ACTIVITY,
  MOCK_DRIVERS,
} from "@/lib/mock"

const CARRIER_ID = "c-002"

export default function CarrierDashboard() {
  const { locale } = useI18n()

  const myShipments = MOCK_SHIPMENTS.filter((s) => s.carrier?.id === CARRIER_ID)
  const activeShipments = myShipments.filter((s) =>
    ["assigned", "picked_up", "in_transit", "at_checkpoint"].includes(s.status)
  )
  const myDrivers = MOCK_DRIVERS.filter((d) => d.carrierId === CARRIER_ID)
  const availableDrivers = myDrivers.filter((d) => d.status === "available")

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "لوحة تحكم الناقل" : "Carrier Dashboard"}
        description={locale === "ar" ? "نظرة عامة على أسطولك وشحناتك" : "Fleet and shipment overview"}
        actions={
          <Button asChild>
            <Link href="/carrier/loads">
              <ClipboardList className="me-2 h-4 w-4" />
              {locale === "ar" ? "الأحمال المتاحة" : "Available Loads"}
            </Link>
          </Button>
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* KPI row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "شحنات نشطة" : "Active Shipments"}
            value={activeShipments.length}
            icon={Truck}
          />
          <StatCard
            label={locale === "ar" ? "سائقون متاحون" : "Available Drivers"}
            value={`${availableDrivers.length} / ${myDrivers.length}`}
            icon={Users}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "مكتملة هذا الشهر" : "Completed This Month"}
            value={CARRIER_KPIS.completedThisMonth}
            icon={CheckCircle}
            variant="success"
            trend={{ value: 8.3, label: locale === "ar" ? "مقارنة بالشهر الماضي" : "vs last month" }}
          />
          <StatCard
            label={locale === "ar" ? "التقييم" : "Rating"}
            value={`${CARRIER_KPIS.rating} ★`}
            icon={Star}
            variant="default"
          />
        </div>

        {/* Active shipments + activity */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">
                {locale === "ar" ? "الشحنات النشطة" : "Active Shipments"}
              </h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/carrier/shipments">
                  {locale === "ar" ? "عرض الكل" : "View all"}
                </Link>
              </Button>
            </div>
            {activeShipments.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-sm text-muted-foreground">
                  {locale === "ar" ? "لا توجد شحنات نشطة" : "No active shipments"}
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {activeShipments.slice(0, 4).map((shipment) => (
                  <ShipmentCard key={shipment.id} shipment={shipment} />
                ))}
              </div>
            )}
          </div>

          {/* Revenue + activity */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {locale === "ar" ? "إيرادات الشهر" : "Monthly Revenue"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold">
                    {(CARRIER_KPIS.revenue / 1_000_000).toFixed(1)}M
                  </span>
                  <span className="text-sm text-muted-foreground mb-0.5">
                    {locale === "ar" ? "ل.س" : "SYP"}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+14.2% {locale === "ar" ? "مقارنة بالشهر الماضي" : "vs last month"}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">
                  {locale === "ar" ? "آخر النشاطات" : "Recent Activity"}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <ActivityFeed items={RECENT_ACTIVITY} maxItems={5} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
