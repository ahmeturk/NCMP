"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, ChevronRight, ChevronLeft, MapPin, Package, Truck, ClipboardCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PageTitle } from "@/components/layout/page-title"
import { CarrierCard } from "@/components/domain/carrier-card"
import { ShipmentMap } from "@/components/map/shipment-map"
import type { MapMarker } from "@/components/map/shipment-map"
import { useI18n } from "@/lib/i18n"
import { MOCK_CARRIERS } from "@/lib/mock"
import { cn } from "@/lib/utils"

// ── Syrian cities ──────────────────────────────────────────────────────────────
const SYRIAN_CITIES = [
  { value: "damascus",  ar: "دمشق",         en: "Damascus",    lat: 33.5138, lng: 36.2765 },
  { value: "aleppo",    ar: "حلب",           en: "Aleppo",      lat: 36.2021, lng: 37.1343 },
  { value: "homs",      ar: "حمص",           en: "Homs",        lat: 34.7324, lng: 36.7137 },
  { value: "hama",      ar: "حماة",          en: "Hama",        lat: 35.1318, lng: 36.7512 },
  { value: "latakia",   ar: "اللاذقية",      en: "Latakia",     lat: 35.5318, lng: 35.7914 },
  { value: "tartus",    ar: "طرطوس",         en: "Tartus",      lat: 34.8888, lng: 35.8872 },
  { value: "deirezzor", ar: "دير الزور",     en: "Deir ez-Zor", lat: 35.3357, lng: 40.1416 },
  { value: "raqqa",     ar: "الرقة",         en: "Raqqa",       lat: 35.9525, lng: 39.0126 },
  { value: "qamishli",  ar: "القامشلي",      en: "Qamishli",    lat: 37.0514, lng: 41.2277 },
  { value: "daraa",     ar: "درعا",          en: "Daraa",       lat: 32.6189, lng: 36.1021 },
  { value: "suwayda",   ar: "السويداء",      en: "Suwayda",     lat: 32.7085, lng: 36.5648 },
  { value: "idlib",     ar: "إدلب",          en: "Idlib",       lat: 35.9308, lng: 36.6338 },
]

const CARGO_TYPES = [
  { value: "general",      ar: "عام",          en: "General" },
  { value: "fragile",      ar: "قابل للكسر",    en: "Fragile" },
  { value: "refrigerated", ar: "مبرد",          en: "Refrigerated" },
  { value: "hazardous",    ar: "خطر",           en: "Hazardous" },
  { value: "documents",    ar: "وثائق",         en: "Documents" },
  { value: "electronics",  ar: "إلكترونيات",    en: "Electronics" },
]

// ── Step meta ──────────────────────────────────────────────────────────────────
const STEPS = [
  { icon: MapPin,         ar: "المسار",             en: "Route" },
  { icon: Package,        ar: "تفاصيل البضاعة",      en: "Cargo Details" },
  { icon: Truck,          ar: "مطابقة الناقل",        en: "Carrier Matching" },
  { icon: ClipboardCheck, ar: "التأكيد",             en: "Confirmation" },
]

interface FormData {
  originKey:   string
  destKey:     string
  description: string
  cargoType:   string
  weight:      string
  volume:      string
  value:       string
  carrierId:   string
}

const EMPTY_FORM: FormData = {
  originKey:   "",
  destKey:     "",
  description: "",
  cargoType:   "",
  weight:      "",
  volume:      "",
  value:       "",
  carrierId:   "",
}

// ── Deterministic tracking number ──────────────────────────────────────────────
const NEW_TRACKING = "NCMP-2026-00057"

export default function CreateShipmentPage() {
  const { locale } = useI18n()
  const router = useRouter()
  const isAr = locale === "ar"

  const [step, setStep]         = useState(1)
  const [form, setForm]         = useState<FormData>(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors]     = useState<Partial<Record<keyof FormData, string>>>({})

  function set<K extends keyof FormData>(key: K, val: string) {
    setForm((f) => ({ ...f, [key]: val }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  // ── Validation per step ────────────────────────────────────────────────────
  function validateStep(s: number): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {}
    if (s === 1) {
      if (!form.originKey) errs.originKey = isAr ? "اختر مدينة الإرسال" : "Select origin city"
      if (!form.destKey)   errs.destKey   = isAr ? "اختر مدينة الوصول" : "Select destination city"
      if (form.originKey && form.destKey && form.originKey === form.destKey)
        errs.destKey = isAr ? "يجب أن تختلف المدينتان" : "Origin and destination must differ"
    }
    if (s === 2) {
      if (!form.description) errs.description = isAr ? "أدخل وصف البضاعة" : "Enter cargo description"
      if (!form.cargoType)   errs.cargoType   = isAr ? "اختر نوع البضاعة" : "Select cargo type"
      if (!form.weight)      errs.weight      = isAr ? "أدخل وزن البضاعة" : "Enter weight"
      if (!form.value)       errs.value       = isAr ? "أدخل القيمة التقديرية" : "Enter estimated value"
    }
    if (s === 3) {
      if (!form.carrierId) errs.carrierId = isAr ? "اختر ناقلاً" : "Select a carrier"
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleNext() {
    if (validateStep(step)) setStep((s) => s + 1)
  }

  function handleBack() {
    setStep((s) => s - 1)
  }

  // ── Derived data ───────────────────────────────────────────────────────────
  const originCity  = SYRIAN_CITIES.find((c) => c.value === form.originKey)
  const destCity    = SYRIAN_CITIES.find((c) => c.value === form.destKey)
  const mapMarkers: MapMarker[] = [
    ...(originCity ? [{ id: "origin", lat: originCity.lat, lng: originCity.lng, label: isAr ? originCity.ar : originCity.en, type: "origin" as const }] : []),
    ...(destCity   ? [{ id: "dest",   lat: destCity.lat,   lng: destCity.lng,   label: isAr ? destCity.ar   : destCity.en,   type: "destination" as const }] : []),
  ]
  const mapCenter: [number, number] | undefined =
    originCity && destCity
      ? [(originCity.lat + destCity.lat) / 2, (originCity.lng + destCity.lng) / 2]
      : originCity ? [originCity.lat, originCity.lng]
      : destCity   ? [destCity.lat,   destCity.lng]
      : undefined

  const activeCarriers = [...MOCK_CARRIERS]
    .filter((c) => c.status === "active")
    .sort((a, b) => b.rating - a.rating)

  const selectedCarrier = MOCK_CARRIERS.find((c) => c.id === form.carrierId)
  const selectedCargoType = CARGO_TYPES.find((t) => t.value === form.cargoType)

  // ── Success screen ─────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="flex flex-col">
        <PageTitle
          title={isAr ? "إنشاء شحنة" : "Create Shipment"}
        />
        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-20 px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-foreground">
              {isAr ? "تم إنشاء الشحنة بنجاح" : "Shipment created successfully"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isAr ? "رقم التتبع:" : "Tracking number:"}
            </p>
            <p className="font-mono text-lg font-semibold text-primary">{NEW_TRACKING}</p>
          </div>
          <Button onClick={() => router.push("/shipper/shipments")}>
            {isAr ? "العودة إلى الشحنات" : "Back to Shipments"}
          </Button>
        </div>
      </div>
    )
  }

  // ── Step indicator ─────────────────────────────────────────────────────────
  function StepIndicator() {
    return (
      <div className="flex items-center justify-center gap-0 overflow-x-auto px-6 py-4 border-b border-border bg-muted/30">
        {STEPS.map((s, i) => {
          const num = i + 1
          const isActive    = step === num
          const isCompleted = step > num
          return (
            <div key={num} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                    isCompleted && "border-primary bg-primary text-primary-foreground",
                    isActive    && "border-primary bg-primary/10 text-primary",
                    !isActive && !isCompleted && "border-border bg-background text-muted-foreground"
                  )}
                >
                  {isCompleted ? "✓" : num}
                </div>
                <span
                  className={cn(
                    "hidden text-[10px] sm:block whitespace-nowrap",
                    isActive ? "font-medium text-primary" : "text-muted-foreground"
                  )}
                >
                  {isAr ? s.ar : s.en}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 w-10 sm:w-16 transition-colors",
                    step > num ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  // ── Navigation buttons ─────────────────────────────────────────────────────
  function NavButtons({ onNext }: { onNext?: () => void }) {
    return (
      <div className="flex items-center justify-between border-t border-border bg-card px-6 py-4">
        <Button
          variant="outline"
          onClick={step === 1 ? () => router.push("/shipper/shipments") : handleBack}
        >
          {isAr ? <ChevronRight className="me-1.5 h-4 w-4" /> : <ChevronLeft className="me-1.5 h-4 w-4" />}
          {step === 1 ? (isAr ? "إلغاء" : "Cancel") : (isAr ? "السابق" : "Back")}
        </Button>
        {step < 4 && (
          <Button onClick={onNext ?? handleNext}>
            {isAr ? "التالي" : "Next"}
            {isAr ? <ChevronLeft className="ms-1.5 h-4 w-4" /> : <ChevronRight className="ms-1.5 h-4 w-4" />}
          </Button>
        )}
        {step === 4 && (
          <Button onClick={() => setSubmitted(true)} className="bg-green-600 hover:bg-green-700 text-white">
            {isAr ? "إرسال الشحنة" : "Submit Shipment"}
          </Button>
        )}
      </div>
    )
  }

  // ── Step 1: Route ──────────────────────────────────────────────────────────
  function Step1() {
    return (
      <div className="flex flex-col gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label>{isAr ? "مدينة الإرسال" : "Origin City"}</Label>
            <Select value={form.originKey} onValueChange={(v) => set("originKey", v)}>
              <SelectTrigger className={cn(errors.originKey && "border-red-400")}>
                <SelectValue placeholder={isAr ? "اختر مدينة الإرسال" : "Select origin city"} />
              </SelectTrigger>
              <SelectContent>
                {SYRIAN_CITIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {isAr ? c.ar : c.en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.originKey && <p className="text-xs text-red-500">{errors.originKey}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>{isAr ? "مدينة الوصول" : "Destination City"}</Label>
            <Select value={form.destKey} onValueChange={(v) => set("destKey", v)}>
              <SelectTrigger className={cn(errors.destKey && "border-red-400")}>
                <SelectValue placeholder={isAr ? "اختر مدينة الوصول" : "Select destination city"} />
              </SelectTrigger>
              <SelectContent>
                {SYRIAN_CITIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {isAr ? c.ar : c.en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.destKey && <p className="text-xs text-red-500">{errors.destKey}</p>}
          </div>
        </div>

        {(originCity || destCity) && (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-muted-foreground">
              {isAr ? "معاينة المسار" : "Route Preview"}
            </p>
            <ShipmentMap
              markers={mapMarkers}
              center={mapCenter}
              zoom={mapMarkers.length === 2 ? 7 : 9}
              height="280px"
              showRoute={mapMarkers.length === 2}
            />
          </div>
        )}

        <NavButtons />
      </div>
    )
  }

  // ── Step 2: Cargo Details ──────────────────────────────────────────────────
  function Step2() {
    return (
      <div className="flex flex-col gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label>{isAr ? "وصف البضاعة" : "Cargo Description"}</Label>
            <Input
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder={isAr ? "مثال: إلكترونيات وأجهزة كمبيوتر" : "e.g. Electronics & Computers"}
              className={cn(errors.description && "border-red-400")}
            />
            {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>{isAr ? "نوع البضاعة" : "Cargo Type"}</Label>
            <Select value={form.cargoType} onValueChange={(v) => set("cargoType", v)}>
              <SelectTrigger className={cn(errors.cargoType && "border-red-400")}>
                <SelectValue placeholder={isAr ? "اختر نوع البضاعة" : "Select cargo type"} />
              </SelectTrigger>
              <SelectContent>
                {CARGO_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {isAr ? t.ar : t.en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.cargoType && <p className="text-xs text-red-500">{errors.cargoType}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>{isAr ? "الوزن (كجم)" : "Weight (kg)"}</Label>
            <Input
              type="number"
              min="0"
              value={form.weight}
              onChange={(e) => set("weight", e.target.value)}
              placeholder={isAr ? "مثال: 500" : "e.g. 500"}
              className={cn(errors.weight && "border-red-400")}
            />
            {errors.weight && <p className="text-xs text-red-500">{errors.weight}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>
              {isAr ? "الحجم (م³) — اختياري" : "Volume (m³) — optional"}
            </Label>
            <Input
              type="number"
              min="0"
              value={form.volume}
              onChange={(e) => set("volume", e.target.value)}
              placeholder={isAr ? "مثال: 2.5" : "e.g. 2.5"}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>{isAr ? "القيمة التقديرية (ل.س)" : "Estimated Value (SYP)"}</Label>
            <Input
              type="number"
              min="0"
              value={form.value}
              onChange={(e) => set("value", e.target.value)}
              placeholder={isAr ? "مثال: 1000000" : "e.g. 1000000"}
              className={cn(errors.value && "border-red-400")}
            />
            {errors.value && <p className="text-xs text-red-500">{errors.value}</p>}
          </div>
        </div>

        <NavButtons />
      </div>
    )
  }

  // ── Step 3: Carrier Matching ───────────────────────────────────────────────
  function Step3() {
    return (
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-0.5">
          <p className="text-sm text-muted-foreground">
            {isAr
              ? "المطابقة بناءً على المسار ونوع البضاعة"
              : "Matching based on route and cargo type"}
          </p>
          {errors.carrierId && (
            <p className="text-sm text-red-500">{errors.carrierId}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {activeCarriers.map((carrier) => (
            <div
              key={carrier.id}
              className="relative flex flex-col gap-3"
            >
              <div
                className={cn(
                  "rounded-lg border-2 transition-colors",
                  form.carrierId === carrier.id
                    ? "border-primary"
                    : "border-transparent"
                )}
              >
                <CarrierCard
                  carrier={carrier}
                  onClick={() => set("carrierId", carrier.id)}
                />
              </div>
              <Button
                size="sm"
                variant={form.carrierId === carrier.id ? "default" : "outline"}
                className="w-full"
                onClick={() => set("carrierId", carrier.id)}
              >
                {form.carrierId === carrier.id
                  ? (isAr ? "✓ تم الاختيار" : "✓ Selected")
                  : (isAr ? "اختيار" : "Select")}
              </Button>
            </div>
          ))}
        </div>

        <NavButtons />
      </div>
    )
  }

  // ── Step 4: Confirmation ───────────────────────────────────────────────────
  function Step4() {
    return (
      <div className="flex flex-col gap-6 p-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              {isAr ? "ملخص الشحنة" : "Shipment Summary"}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-sm">
            {/* Route */}
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {isAr ? "المسار" : "Route"}
              </p>
              <p className="font-medium" dir="ltr">
                {originCity ? (isAr ? originCity.ar : originCity.en) : "—"}
                {" → "}
                {destCity ? (isAr ? destCity.ar : destCity.en) : "—"}
              </p>
            </div>

            <Separator />

            {/* Cargo */}
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {isAr ? "البضاعة" : "Cargo"}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {selectedCargoType ? (isAr ? selectedCargoType.ar : selectedCargoType.en) : "—"}
                </Badge>
                <span>{form.description || "—"}</span>
              </div>
              <p className="text-muted-foreground">
                {isAr ? "الوزن:" : "Weight:"} {form.weight} kg
                {form.volume ? ` · ${isAr ? "الحجم:" : "Volume:"} ${form.volume} m³` : ""}
              </p>
              <p className="text-muted-foreground">
                {isAr ? "القيمة:" : "Value:"}{" "}
                {form.value ? Number(form.value).toLocaleString() + " ل.س" : "—"}
              </p>
            </div>

            <Separator />

            {/* Carrier */}
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {isAr ? "الناقل" : "Carrier"}
              </p>
              {selectedCarrier ? (
                <p className="font-medium">
                  {locale === "ar" ? selectedCarrier.name : selectedCarrier.nameEn}
                </p>
              ) : (
                <p className="text-muted-foreground">{isAr ? "غير محدد" : "Not selected"}</p>
              )}
            </div>
          </CardContent>
        </Card>

        <NavButtons />
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "إنشاء شحنة جديدة" : "Create New Shipment"}
        description={isAr ? STEPS[step - 1].ar : STEPS[step - 1].en}
      />
      <StepIndicator />

      {step === 1 && <Step1 />}
      {step === 2 && <Step2 />}
      {step === 3 && <Step3 />}
      {step === 4 && <Step4 />}
    </div>
  )
}
