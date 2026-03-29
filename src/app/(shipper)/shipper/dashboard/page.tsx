"use client"

import { PageTitle } from "@/components/layout/page-title"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/domain/stat-card"
import { ShipmentCard } from "@/components/domain/shipment-card"
import { ActivityFeed } from "@/components/domain/activity-feed"
import {
  PackagePlus,
  Package,
  Truck,
  CheckCircle,
  AlertTriangle,
  Clock,
} from "lucide-react"
import Link from "next/link"
import {
  MOCK_SHIPMENTS,
  SHIPPER_KPIS,
  RECENT_ACTIVITY,
} from "@/lib/mock"

const SHIPPER_ID = "sh-001"

export default function ShipperDashboard() {
  const { t, locale } = useI18n()

  const myShipments = MOCK_SHIPMENTS.filter((s) => s.shipper.id === SHIPPER_ID)
  const recentShipments = myShipments.slice(0, 4)
  const myActivity = RECENT_ACTIVITY.filter((a) =>
    myShipments.some((s) => s.trackingNumber === a.relatedId)
  ).slice(0, 6)

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "لوحة التحكم" : "Dashboard"}
        description={locale === "ar" ? "نظرة عامة على شحناتك" : "Overview of your shipments"}
        actions={
          <Button asChild>
            <Link href="/shipper/shipments/create">
              <PackagePlus className="me-2 h-4 w-4" />
              {locale === "ar" ? "إنشاء شحنة" : "New Shipment"}
            </Link>
          </Button>
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* KPI row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "إجمالي الشحنات" : "Total Shipments"}
            value={SHIPPER_KPIS.totalShipments}
            icon={Package}
          />
          <StatCard
            label={locale === "ar" ? "شحنات نشطة" : "Active Shipments"}
            value={SHIPPER_KPIS.activeShipments}
            icon={Truck}
            variant="default"
            trend={{ value: 12.5, label: locale === "ar" ? "مقارنة بالشهر الماضي" : "vs last month" }}
          />
          <StatCard
            label={locale === "ar" ? "تم التسليم هذا الشهر" : "Delivered This Month"}
            value={SHIPPER_KPIS.deliveredThisMonth}
            icon={CheckCircle}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "في انتظار المطابقة" : "Awaiting Match"}
            value={SHIPPER_KPIS.pendingMatching}
            icon={Clock}
            variant="warning"
          />
        </div>

        {/* Recent shipments + activity */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          {/* Recent shipments */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">
                {locale === "ar" ? "آخر الشحنات" : "Recent Shipments"}
              </h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/shipper/shipments">
                  {locale === "ar" ? "عرض الكل" : "View all"}
                </Link>
              </Button>
            </div>
            {recentShipments.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-sm text-muted-foreground">
                  {locale === "ar" ? "لا توجد شحنات بعد" : "No shipments yet"}
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {recentShipments.map((shipment) => (
                  <ShipmentCard key={shipment.id} shipment={shipment} />
                ))}
              </div>
            )}
          </div>

          {/* Activity feed */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "آخر النشاطات" : "Recent Activity"}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <ActivityFeed items={myActivity.length > 0 ? myActivity : RECENT_ACTIVITY} maxItems={8} />
            </CardContent>
          </Card>
        </div>

        {/* Alert: exceptions */}
        {SHIPPER_KPIS.exceptions > 0 && (
          <Card className="border-destructive/50 bg-destructive/5">
            <CardContent className="flex items-center gap-3 py-4">
              <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
              <p className="text-sm text-destructive font-medium">
                {locale === "ar"
                  ? `لديك ${SHIPPER_KPIS.exceptions} شحنة في حالة استثناء تتطلب اهتمامك`
                  : `You have ${SHIPPER_KPIS.exceptions} shipment(s) with exceptions requiring attention`}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
