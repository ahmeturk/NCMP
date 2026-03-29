"use client"

import { PageTitle } from "@/components/layout/page-title"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/domain/stat-card"
import { ShipmentCard } from "@/components/domain/shipment-card"
import { ActivityFeed } from "@/components/domain/activity-feed"
import {
  Package,
  AlertTriangle,
  CheckCircle,
  Truck,
  Clock,
  Users,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import {
  MOCK_SHIPMENTS,
  NATIONAL_KPIS,
  RECENT_ACTIVITY,
  getExceptionShipments,
  getActiveShipments,
} from "@/lib/mock"

export default function OperatorDashboard() {
  const { locale } = useI18n()

  const exceptions = getExceptionShipments()
  const active = getActiveShipments()
  const pending = MOCK_SHIPMENTS.filter((s) => s.status === "pending")

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "برج المراقبة" : "Control Tower"}
        description={
          locale === "ar"
            ? "نظرة شاملة على حركة الشحن الوطنية"
            : "Comprehensive national freight visibility"
        }
        actions={
          <Button variant="outline" asChild>
            <Link href="/operator/reports">
              <BarChart3 className="me-2 h-4 w-4" />
              {locale === "ar" ? "التقارير" : "Reports"}
            </Link>
          </Button>
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* National KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "شحنات نشطة" : "Active Shipments"}
            value={NATIONAL_KPIS.activeShipments}
            icon={Package}
            trend={{ value: 6.4, label: locale === "ar" ? "مقارنة بالأمس" : "vs yesterday" }}
          />
          <StatCard
            label={locale === "ar" ? "استثناءات تحتاج تدخل" : "Exceptions Requiring Action"}
            value={NATIONAL_KPIS.exceptionCount}
            icon={AlertTriangle}
            variant="destructive"
          />
          <StatCard
            label={locale === "ar" ? "تم التسليم هذا الشهر" : "Delivered This Month"}
            value={NATIONAL_KPIS.deliveredThisMonth}
            icon={CheckCircle}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "ناقلون نشطون" : "Active Carriers"}
            value={`${NATIONAL_KPIS.activeCarriers} / ${NATIONAL_KPIS.totalCarriers}`}
            icon={Truck}
          />
        </div>

        {/* Secondary KPIs */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-2.5 text-primary">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{NATIONAL_KPIS.avgDeliveryDays}</p>
              <p className="text-sm text-muted-foreground">
                {locale === "ar" ? "متوسط أيام التسليم" : "Avg. Delivery Days"}
              </p>
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-2.5 text-green-600">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{NATIONAL_KPIS.onTimeRate}%</p>
              <p className="text-sm text-muted-foreground">
                {locale === "ar" ? "معدل التسليم في الوقت المحدد" : "On-Time Delivery Rate"}
              </p>
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-2.5 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold">{NATIONAL_KPIS.activeDrivers}</p>
              <p className="text-sm text-muted-foreground">
                {locale === "ar" ? "سائقون على رحلة" : "Drivers On Trip"}
              </p>
            </div>
          </Card>
        </div>

        {/* Exceptions + activity */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  {locale === "ar" ? "الاستثناءات النشطة" : "Active Exceptions"}
                  <Badge variant="destructive" className="ms-1">{exceptions.length}</Badge>
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/operator/exceptions">
                    {locale === "ar" ? "عرض الكل" : "View all"}
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {exceptions.map((shipment) => (
                <ShipmentCard key={shipment.id} shipment={shipment} />
              ))}
              {exceptions.length === 0 && (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  {locale === "ar" ? "لا توجد استثناءات نشطة" : "No active exceptions"}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "نشاطات المنصة الأخيرة" : "Recent Platform Activity"}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <ActivityFeed items={RECENT_ACTIVITY} maxItems={10} />
            </CardContent>
          </Card>
        </div>

        {/* Pending matching */}
        {pending.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500" />
                  {locale === "ar" ? "شحنات بانتظار المطابقة" : "Shipments Awaiting Matching"}
                  <Badge className="ms-1 bg-amber-100 text-amber-700 border-amber-200">
                    {pending.length}
                  </Badge>
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {pending.slice(0, 4).map((shipment) => (
                  <ShipmentCard key={shipment.id} shipment={shipment} />
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
