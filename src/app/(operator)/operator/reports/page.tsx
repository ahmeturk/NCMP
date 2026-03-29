"use client"

import { useMemo } from "react"
import { Download, Package, TrendingUp, Clock, Banknote } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { StatCard } from "@/components/domain/stat-card"
import { DataTable } from "@/components/data/data-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { useI18n } from "@/lib/i18n"
import {
  NATIONAL_KPIS,
  MONTHLY_SHIPMENT_VOLUME,
  STATUS_DISTRIBUTION,
  CARRIER_PERFORMANCE,
  WEEKLY_EXCEPTIONS,
  REGIONAL_ACTIVITY,
} from "@/lib/mock"

type RegionRow = (typeof REGIONAL_ACTIVITY)[number] & { id: string }

export default function OperatorReportsPage() {
  const { locale } = useI18n()

  // Format total value: 182_390_000 → "182.4M ل.س"
  const formattedTotalValue = useMemo(() => {
    const millions = NATIONAL_KPIS.totalValueTransported / 1_000_000
    return locale === "ar"
      ? `${millions.toFixed(1)}م ل.س`
      : `${millions.toFixed(1)}M SYP`
  }, [locale])

  // Monthly chart data — use Arabic month key when locale is AR
  const monthlyData = useMemo(
    () =>
      MONTHLY_SHIPMENT_VOLUME.map((d) => ({
        ...d,
        name: locale === "ar" ? d.ar : d.month,
      })),
    [locale]
  )

  // Status distribution for pie — label uses AR name when locale AR
  const statusPieData = useMemo(
    () =>
      STATUS_DISTRIBUTION.map((d) => ({
        ...d,
        name: locale === "ar" ? d.ar : d.status,
        value: d.count,
      })),
    [locale]
  )

  // Carrier performance data — horizontal bar
  const carrierData = useMemo(
    () =>
      CARRIER_PERFORMANCE.map((c) => ({
        ...c,
        name: locale === "ar" ? c.name : c.nameEn,
      })),
    [locale]
  )

  // Weekly exceptions — use AR week label when locale AR
  const weeklyData = useMemo(
    () =>
      WEEKLY_EXCEPTIONS.map((w) => ({
        ...w,
        name: locale === "ar" ? w.week : w.weekEn,
      })),
    [locale]
  )

  // Regional table rows
  const regionalRows: RegionRow[] = useMemo(
    () => REGIONAL_ACTIVITY.map((r, i) => ({ ...r, id: `region-${i}` })),
    []
  )

  const regionalColumns = useMemo(
    () => [
      {
        key: "region" as keyof RegionRow,
        header: locale === "ar" ? "المنطقة" : "Region",
        cell: (row: RegionRow) =>
          locale === "ar" ? row.region : row.regionEn,
      },
      {
        key: "shipments" as keyof RegionRow,
        header: locale === "ar" ? "الشحنات" : "Shipments",
        sortable: true,
      },
      {
        key: "active" as keyof RegionRow,
        header: locale === "ar" ? "نشطة" : "Active",
        sortable: true,
      },
      {
        key: "delivered" as keyof RegionRow,
        header: locale === "ar" ? "مُسلَّمة" : "Delivered",
        sortable: true,
      },
    ],
    [locale]
  )

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "التقارير والإحصاءات" : "Reports & Analytics"}
        description={
          locale === "ar"
            ? "نظرة تحليلية على أداء المنصة الوطنية"
            : "Analytical overview of national platform performance"
        }
        actions={
          <Tooltip>
            <TooltipTrigger asChild>
              <Button disabled variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                {locale === "ar" ? "تصدير PDF" : "Export PDF"}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {locale === "ar" ? "وضع العرض التجريبي" : "Demo mode"}
            </TooltipContent>
          </Tooltip>
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* Section 1 — National KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={locale === "ar" ? "إجمالي الشحنات" : "Total Shipments"}
            value={NATIONAL_KPIS.totalShipments}
            icon={Package}
          />
          <StatCard
            label={locale === "ar" ? "معدل التسليم في الوقت" : "On-Time Rate"}
            value={`${NATIONAL_KPIS.onTimeRate}%`}
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            label={locale === "ar" ? "متوسط أيام التسليم" : "Avg. Delivery Days"}
            value={NATIONAL_KPIS.avgDeliveryDays}
            icon={Clock}
          />
          <StatCard
            label={locale === "ar" ? "إجمالي قيمة الشحنات" : "Total Value Transported"}
            value={formattedTotalValue}
            icon={Banknote}
            variant="default"
          />
        </div>

        {/* Section 2 — Monthly Volume Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar"
                ? "حجم الشحنات الشهري (12 شهراً)"
                : "Monthly Shipment Volume (12 months)"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <RechartsTooltip />
                <Legend />
                <Bar
                  dataKey="shipments"
                  name={locale === "ar" ? "الشحنات" : "Shipments"}
                  fill="#0d9488"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="delivered"
                  name={locale === "ar" ? "مُسلَّمة" : "Delivered"}
                  fill="#22c55e"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Section 3 — Pie + Carrier bar side by side */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Status Distribution Pie */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar" ? "توزيع حالات الشحنات" : "Shipment Status Distribution"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusPieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label={({ value }) =>
                      `${((value / NATIONAL_KPIS.totalShipments) * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Carrier Performance Bar */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar"
                  ? "أداء الناقلين (شحنات مكتملة هذا الشهر)"
                  : "Carrier Performance (Completed This Month)"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={carrierData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={locale === "ar" ? 110 : 130}
                    tick={{ fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <RechartsTooltip />
                  <Bar
                    dataKey="completedThisMonth"
                    name={locale === "ar" ? "مكتملة" : "Completed"}
                    fill="#0d9488"
                    radius={[0, 3, 3, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Section 4 — Weekly Exceptions Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar"
                ? "تطور الاستثناءات الأسبوعية"
                : "Weekly Exception Trend"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <RechartsTooltip />
                <Line
                  type="monotone"
                  dataKey="exceptions"
                  name={locale === "ar" ? "استثناءات" : "Exceptions"}
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#ef4444" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Section 5 — Regional Summary Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar" ? "ملخص النشاط الإقليمي" : "Regional Activity Summary"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable<RegionRow>
              data={regionalRows}
              columns={regionalColumns}
              emptyMessage={locale === "ar" ? "لا توجد بيانات" : "No data"}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
