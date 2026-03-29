"use client"

import { useState, useMemo, useEffect } from "react"
import { CheckCircle, AlertTriangle, ChevronDown, ChevronUp, Phone } from "lucide-react"
import { PageTitle } from "@/components/layout/page-title"
import { StatusBadge } from "@/components/domain/status-badge"
import { EmptyState } from "@/components/data/empty-state"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Label } from "@/components/ui/label"
import { useI18n } from "@/lib/i18n"
import { MOCK_SHIPMENTS } from "@/lib/mock"
import type { Shipment } from "@/lib/types/shipment"

const FIXED_NOW = "2026-03-29T12:00:00Z"

function relativeTime(iso: string, locale: "ar" | "en"): string {
  const diffMs = new Date(FIXED_NOW).getTime() - new Date(iso).getTime()
  const days = Math.floor(diffMs / 86400000)
  const hours = Math.floor((diffMs % 86400000) / 3600000)
  if (locale === "ar") return days > 0 ? `منذ ${days} يوم` : `منذ ${hours} ساعة`
  return days > 0 ? `${days}d ago` : `${hours}h ago`
}

const CARGO_TYPE_LABELS: Record<string, { ar: string; en: string }> = {
  general:      { ar: "عام",        en: "General" },
  fragile:      { ar: "هش",         en: "Fragile" },
  refrigerated: { ar: "مبرد",       en: "Refrigerated" },
  hazardous:    { ar: "خطر",        en: "Hazardous" },
  documents:    { ar: "وثائق",      en: "Documents" },
  electronics:  { ar: "إلكترونيات", en: "Electronics" },
}

export default function OperatorExceptionsPage() {
  const { locale } = useI18n()

  const allExceptions = useMemo(
    () => MOCK_SHIPMENTS.filter((s) => s.status === "exception"),
    []
  )

  const [resolvedIds, setResolvedIds] = useState<string[]>([])
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)
  const [resolutionNote, setResolutionNote] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [showResolved, setShowResolved] = useState(false)

  const activeExceptions = useMemo(
    () => allExceptions.filter((s) => !resolvedIds.includes(s.id)),
    [allExceptions, resolvedIds]
  )

  const resolvedExceptions = useMemo(
    () => allExceptions.filter((s) => resolvedIds.includes(s.id)),
    [allExceptions, resolvedIds]
  )

  // Auto-dismiss success alert after 5 seconds
  useEffect(() => {
    if (!successMessage) return
    const timer = setTimeout(() => setSuccessMessage(null), 5000)
    return () => clearTimeout(timer)
  }, [successMessage])

  function openResolveDialog(shipment: Shipment) {
    setSelectedShipment(shipment)
    setResolutionNote("")
    setDialogOpen(true)
  }

  function handleConfirmResolve() {
    if (!selectedShipment || resolutionNote.trim().length < 5) return
    setResolvedIds((prev) => [...prev, selectedShipment.id])
    const trackingNum = selectedShipment.trackingNumber
    setDialogOpen(false)
    setSelectedShipment(null)
    setResolutionNote("")
    setSuccessMessage(
      locale === "ar"
        ? `تم حل الاستثناء للشحنة ${trackingNum}`
        : `Exception resolved for shipment ${trackingNum}`
    )
  }

  const noteValid = resolutionNote.trim().length >= 5

  return (
    <div>
      <PageTitle
        title={locale === "ar" ? "إدارة الاستثناءات" : "Exception Management"}
        description={
          locale === "ar"
            ? "مراجعة وحل استثناءات الشحن النشطة"
            : "Review and resolve active shipment exceptions"
        }
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              {activeExceptions.length}{" "}
              {locale === "ar" ? "نشط" : "active"}
            </Badge>
            {resolvedExceptions.length > 0 && (
              <Badge className="gap-1 bg-green-100 text-green-700 border-green-200">
                <CheckCircle className="h-3 w-3" />
                {resolvedExceptions.length}{" "}
                {locale === "ar" ? "محلول" : "resolved"}
              </Badge>
            )}
          </div>
        }
      />

      <div className="space-y-4 p-6">
        {/* Success alert */}
        {successMessage && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-700">{successMessage}</AlertDescription>
          </Alert>
        )}

        {/* Active exceptions */}
        {activeExceptions.length === 0 ? (
          <EmptyState
            icon={CheckCircle}
            title={locale === "ar" ? "لا توجد استثناءات نشطة" : "No active exceptions"}
            description={
              locale === "ar"
                ? "جميع الشحنات تسير بشكل طبيعي"
                : "All shipments are running smoothly"
            }
          />
        ) : (
          <div className="space-y-4">
            {activeExceptions.map((shipment) => {
              const lastNote = [...shipment.timeline]
                .reverse()
                .find((t) => t.note)
              const cargoLabel =
                CARGO_TYPE_LABELS[shipment.cargo.type]?.[locale] ?? shipment.cargo.type

              return (
                <Card
                  key={shipment.id}
                  className="border-destructive/40 bg-destructive/5"
                >
                  <CardContent className="p-4 space-y-3">
                    {/* Header row */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <StatusBadge status={shipment.status} size="sm" />
                      <span className="font-mono text-sm font-semibold text-foreground">
                        {shipment.trackingNumber}
                      </span>
                    </div>

                    <Separator />

                    {/* Exception note */}
                    {lastNote?.note && (
                      <div className="flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                        <p className="text-sm text-destructive">{lastNote.note}</p>
                      </div>
                    )}

                    {/* Route */}
                    <p className="text-sm font-medium">
                      {shipment.origin.city}{" "}
                      <span className="text-muted-foreground">→</span>{" "}
                      {shipment.destination.city}
                    </p>

                    {/* Details row */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span>
                        {locale === "ar" ? "الناقل:" : "Carrier:"}{" "}
                        <span className="text-foreground">
                          {shipment.carrier?.name ?? (locale === "ar" ? "غير مُعيَّن" : "Unassigned")}
                        </span>
                      </span>
                      <span>
                        {locale === "ar" ? "السائق:" : "Driver:"}{" "}
                        <span className="text-foreground">
                          {shipment.driver?.name ?? (locale === "ar" ? "غير محدد" : "N/A")}
                        </span>
                      </span>
                      <span>
                        {locale === "ar" ? "البضاعة:" : "Cargo:"}{" "}
                        <span className="text-foreground">
                          {cargoLabel},{" "}
                          {shipment.cargo.weight.toLocaleString()} kg
                        </span>
                      </span>
                    </div>

                    {/* Footer row */}
                    <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                      <p className="text-xs text-muted-foreground">
                        {relativeTime(shipment.updatedAt, locale)}
                      </p>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled
                          className="gap-1.5 text-xs"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {locale === "ar" ? "تواصل مع الناقل" : "Contact Carrier"}
                        </Button>
                        <Button
                          size="sm"
                          className="gap-1.5 text-xs bg-destructive hover:bg-destructive/90"
                          onClick={() => openResolveDialog(shipment)}
                        >
                          <CheckCircle className="h-3.5 w-3.5" />
                          {locale === "ar" ? "حل الاستثناء" : "Resolve Exception"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Resolved section */}
        {resolvedExceptions.length > 0 && (
          <div className="space-y-3 pt-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground"
              onClick={() => setShowResolved((v) => !v)}
            >
              {showResolved ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              {locale === "ar"
                ? `${resolvedExceptions.length} استثناء محلول`
                : `${resolvedExceptions.length} resolved exception${resolvedExceptions.length > 1 ? "s" : ""}`}
            </Button>

            {showResolved && (
              <div className="space-y-3">
                {resolvedExceptions.map((shipment) => (
                  <Card
                    key={shipment.id}
                    className="border-green-200 bg-green-50/50 opacity-80"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <Badge className="gap-1 bg-green-100 text-green-700 border-green-200 text-[10px] px-1.5 py-0">
                            <CheckCircle className="h-3 w-3" />
                            {locale === "ar" ? "تم الحل" : "Resolved"}
                          </Badge>
                          <span className="font-mono text-xs text-muted-foreground">
                            {shipment.trackingNumber}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {shipment.origin.city} → {shipment.destination.city}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Resolve Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {locale === "ar" ? "حل الاستثناء" : "Resolve Exception"}
            </DialogTitle>
            <DialogDescription>
              {selectedShipment && (
                <>
                  {locale === "ar" ? "الشحنة: " : "Shipment: "}
                  <span className="font-mono font-semibold">
                    {selectedShipment.trackingNumber}
                  </span>
                  {" — "}
                  {selectedShipment.origin.city} → {selectedShipment.destination.city}
                </>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            {selectedShipment && (
              <div className="rounded-md border bg-muted/40 p-3 text-sm space-y-1">
                <p className="text-muted-foreground text-xs">
                  {locale === "ar" ? "الناقل:" : "Carrier:"}{" "}
                  <span className="text-foreground font-medium">
                    {selectedShipment.carrier?.name ?? "—"}
                  </span>
                </p>
                <p className="text-muted-foreground text-xs">
                  {locale === "ar" ? "السائق:" : "Driver:"}{" "}
                  <span className="text-foreground font-medium">
                    {selectedShipment.driver?.name ?? "—"}
                  </span>
                </p>
                <p className="text-muted-foreground text-xs">
                  {locale === "ar" ? "الوزن:" : "Weight:"}{" "}
                  <span className="text-foreground font-medium">
                    {selectedShipment.cargo.weight.toLocaleString()} kg
                  </span>
                </p>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="resolution-note">
                {locale === "ar" ? "ملاحظة الحل / Resolution Note" : "Resolution Note / ملاحظة الحل"}
              </Label>
              <textarea
                id="resolution-note"
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                placeholder={locale === "ar" ? "اكتب سبب الحل..." : "Enter resolution reason..."}
                rows={3}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
              />
              {resolutionNote.length > 0 && !noteValid && (
                <p className="text-xs text-destructive">
                  {locale === "ar"
                    ? "يجب أن تكون الملاحظة 5 أحرف على الأقل"
                    : "Note must be at least 5 characters"}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              {locale === "ar" ? "إلغاء" : "Cancel"}
            </Button>
            <Button
              disabled={!noteValid}
              onClick={handleConfirmResolve}
            >
              {locale === "ar" ? "تأكيد الحل" : "Confirm Resolution"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
