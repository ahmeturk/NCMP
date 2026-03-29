"use client"

import { useState, useMemo } from "react"
import { FileText, Download } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { StatCard } from "@/components/domain/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useI18n } from "@/lib/i18n"
import {
  MONTHLY_SHIPMENT_VOLUME,
  CARGO_TYPE_BREAKDOWN,
  CARRIER_PERFORMANCE,
  REGIONAL_ACTIVITY,
  WEEKLY_EXCEPTIONS,
  NATIONAL_KPIS,
} from "@/lib/mock"
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  PieChart,
  Pie,
  Cell,
  LineChart,
} from "recharts"
import { Package, Truck, CheckCircle, AlertTriangle } from "lucide-react"

type ReportType = "monthly" | "carrier" | "regional" | "exceptions"

const PERIOD_OPTIONS = [
  { value: "mar2026", labelAr: "مارس 2026", labelEn: "March 2026" },
  { value: "feb2026", labelAr: "فبراير 2026", labelEn: "February 2026" },
  { value: "jan2026", labelAr: "يناير 2026", labelEn: "January 2026" },
]

export default function GovernmentReportsPage() {
  const { locale } = useI18n()

  const [selectedReport, setSelectedReport] = useState<ReportType>("monthly")
  const [selectedPeriod, setSelectedPeriod] = useState("mar2026")

  // ─── Monthly volume chart data ────────────────────────────────────────────
  const volumeData = useMemo(
    () =>
      MONTHLY_SHIPMENT_VOLUME.map((item) => ({
        name: locale === "ar" ? item.ar : item.month,
        [locale === "ar" ? "الشحنات" : "Shipments"]: item.shipments,
        [locale === "ar" ? "مُسلَّم" : "Delivered"]: item.delivered,
      })),
    [locale]
  )

  const shipmentsKey = locale === "ar" ? "الشحنات" : "Shipments"
  const deliveredKey = locale === "ar" ? "مُسلَّم" : "Delivered"

  // ─── Cargo type pie data ──────────────────────────────────────────────────
  const pieData = useMemo(
    () =>
      CARGO_TYPE_BREAKDOWN.map((c) => ({
        name: locale === "ar" ? c.ar : c.type,
        value: c.count,
        fill: c.color,
      })),
    [locale]
  )

  // ─── Carrier performance chart ────────────────────────────────────────────
  const carrierData = useMemo(
    () =>
      CARRIER_PERFORMANCE.map((c) => ({
        name: locale === "ar" ? c.name : c.nameEn,
        [locale === "ar" ? "معدل الالتزام %" : "On-Time Rate %"]: c.onTimeRate,
      })),
    [locale]
  )
  const onTimeKey = locale === "ar" ? "معدل الالتزام %" : "On-Time Rate %"

  // ─── Regional stacked bar ─────────────────────────────────────────────────
  const regionalData = useMemo(
    () =>
      REGIONAL_ACTIVITY.map((r) => ({
        name: locale === "ar" ? r.region : r.regionEn,
        [locale === "ar" ? "الشحنات" : "Shipments"]: r.shipments,
        [locale === "ar" ? "نشط" : "Active"]: r.active,
        [locale === "ar" ? "مُسلَّم" : "Delivered"]: r.delivered,
      })),
    [locale]
  )

  const regShipmentsKey = locale === "ar" ? "الشحنات" : "Shipments"
  const regActiveKey = locale === "ar" ? "نشط" : "Active"
  const regDeliveredKey = locale === "ar" ? "مُسلَّم" : "Delivered"

  // ─── Weekly exceptions ────────────────────────────────────────────────────
  const exceptionsData = useMemo(
    () =>
      WEEKLY_EXCEPTIONS.map((w) => ({
        name: locale === "ar" ? w.week : w.weekEn,
        [locale === "ar" ? "الاستثناءات" : "Exceptions"]: w.exceptions,
      })),
    [locale]
  )
  const exceptionsKey = locale === "ar" ? "الاستثناءات" : "Exceptions"

  const totalExceptions = useMemo(
    () => WEEKLY_EXCEPTIONS.reduce((sum, w) => sum + w.exceptions, 0),
    []
  )
  const avgExceptions = (totalExceptions / WEEKLY_EXCEPTIONS.length).toFixed(1)

  // ─── Report type options ──────────────────────────────────────────────────
  const reportOptions = [
    {
      value: "monthly" as ReportType,
      labelAr: "تقرير شهري",
      labelEn: "Monthly Report",
    },
    {
      value: "carrier" as ReportType,
      labelAr: "أداء الناقلين",
      labelEn: "Carrier Performance",
    },
    {
      value: "regional" as ReportType,
      labelAr: "النشاط الإقليمي",
      labelEn: "Regional Activity",
    },
    {
      value: "exceptions" as ReportType,
      labelAr: "تقرير الاستثناءات",
      labelEn: "Exceptions Report",
    },
  ]

  const inProgress =
    NATIONAL_KPIS.activeShipments
  const exceptionRate = ((NATIONAL_KPIS.exceptionCount / NATIONAL_KPIS.totalShipments) * 100).toFixed(1)

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "التقارير الوطنية" : "National Reports"}
        description={
          locale === "ar"
            ? "بيانات الشحن الوطني للفترة: مارس 2026"
            : "National freight data for period: March 2026"
        }
      />

      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        {/* Export controls */}
        <Card>
          <CardContent className="flex flex-wrap items-end gap-4 pt-5 pb-4">
            {/* Report type select */}
            <div className="flex flex-col gap-1.5 min-w-52">
              <label className="text-xs font-medium text-muted-foreground">
                {locale === "ar" ? "تحديد التقرير" : "Select Report"}
              </label>
              <Select
                value={selectedReport}
                onValueChange={(v) => setSelectedReport(v as ReportType)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reportOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {locale === "ar" ? opt.labelAr : opt.labelEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Period select */}
            <div className="flex flex-col gap-1.5 min-w-44">
              <label className="text-xs font-medium text-muted-foreground">
                {locale === "ar" ? "الفترة" : "Period"}
              </label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PERIOD_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {locale === "ar" ? opt.labelAr : opt.labelEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator orientation="vertical" className="h-10 hidden sm:block" />

            {/* Export buttons — disabled */}
            <div className="flex flex-col gap-1.5">
              <div className="flex gap-2">
                <Button disabled variant="outline" size="sm" className="gap-1.5">
                  <Download className="h-3.5 w-3.5" />
                  {locale === "ar" ? "تصدير PDF" : "Export PDF"}
                </Button>
                <Button disabled variant="outline" size="sm" className="gap-1.5">
                  <Download className="h-3.5 w-3.5" />
                  {locale === "ar" ? "تصدير Excel" : "Export Excel"}
                </Button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {locale === "ar"
                  ? "التصدير غير متاح في النسخة التجريبية"
                  : "Export not available in demo mode"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section 1 — Monthly Volume (always shown) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              {locale === "ar" ? "حجم الشحنات الشهري" : "Monthly Shipment Volume"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey={shipmentsKey} fill="#0d9488" radius={[3, 3, 0, 0]} />
                <Line
                  type="monotone"
                  dataKey={deliveredKey}
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Section 2 — Conditional by report type */}
        {selectedReport === "monthly" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label={locale === "ar" ? "إجمالي هذا الشهر" : "Total This Month"}
              value={NATIONAL_KPIS.totalShipments}
              icon={Package}
            />
            <StatCard
              label={locale === "ar" ? "تم التسليم" : "Delivered"}
              value={NATIONAL_KPIS.deliveredThisMonth}
              icon={CheckCircle}
              variant="success"
            />
            <StatCard
              label={locale === "ar" ? "قيد التنفيذ" : "In Progress"}
              value={inProgress}
              icon={Truck}
            />
            <StatCard
              label={locale === "ar" ? "معدل الاستثناءات" : "Exception Rate"}
              value={`${exceptionRate}%`}
              icon={AlertTriangle}
              variant="destructive"
            />
          </div>
        )}

        {selectedReport === "carrier" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar"
                  ? "معدل الالتزام بالمواعيد — الناقلون"
                  : "On-Time Rate — Carriers"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={carrierData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={locale === "ar" ? 130 : 140}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Bar dataKey={onTimeKey} fill="#0d9488" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {selectedReport === "regional" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">
                {locale === "ar"
                  ? "النشاط الإقليمي — توزيع الشحنات"
                  : "Regional Activity — Shipment Distribution"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={regionalData} layout="vertical">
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
                  <Bar dataKey={regShipmentsKey} stackId="a" fill="#0d9488" />
                  <Bar dataKey={regActiveKey} stackId="a" fill="#3b82f6" />
                  <Bar dataKey={regDeliveredKey} stackId="a" fill="#22c55e" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {selectedReport === "exceptions" && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">
                  {locale === "ar"
                    ? "الاستثناءات الأسبوعية"
                    : "Weekly Exceptions Trend"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={exceptionsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey={exceptionsKey}
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={{ r: 4, fill: "#ef4444" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard
                label={
                  locale === "ar"
                    ? "إجمالي الاستثناءات هذه الفترة"
                    : "Total Exceptions This Period"
                }
                value={totalExceptions}
                icon={AlertTriangle}
                variant="destructive"
              />
              <StatCard
                label={
                  locale === "ar"
                    ? "متوسط الاستثناءات أسبوعياً"
                    : "Avg Exceptions per Week"
                }
                value={avgExceptions}
                icon={AlertTriangle}
                variant="warning"
              />
            </div>
          </div>
        )}

        {/* Section 3 — Cargo type distribution (always shown) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {locale === "ar"
                ? "توزيع أنواع البضائع"
                : "Cargo Type Distribution"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground pb-2">
          {locale === "ar"
            ? "هذه البيانات للأغراض التجريبية فقط ولا تعكس بيانات حقيقية"
            : "This data is for demonstration purposes only and does not reflect real data"}
        </p>
      </div>
    </div>
  )
}
