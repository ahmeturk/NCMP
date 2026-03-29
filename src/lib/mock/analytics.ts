import type { ActivityItem } from "@/components/domain/activity-feed"

// ─── National KPIs (seeded, demo date 2026-03-29) ────────────────────────────
export const NATIONAL_KPIS = {
  totalShipments: 56,
  activeShipments: 30,      // assigned + picked_up + in_transit + at_checkpoint
  deliveredThisMonth: 12,
  exceptionCount: 3,
  cancelledCount: 3,
  pendingCount: 8,
  totalCarriers: 15,
  activeCarriers: 11,
  totalDrivers: 20,
  activeDrivers: 14,
  avgDeliveryDays: 3.2,
  onTimeRate: 91.7,         // %
  totalValueTransported: 182_390_000, // SYP
}

// ─── Monthly shipment volume (last 12 months) ────────────────────────────────
export const MONTHLY_SHIPMENT_VOLUME = [
  { month: "Apr 2025", ar: "أبريل 25", shipments: 38, delivered: 31 },
  { month: "May 2025", ar: "مايو 25",  shipments: 42, delivered: 38 },
  { month: "Jun 2025", ar: "يونيو 25", shipments: 45, delivered: 40 },
  { month: "Jul 2025", ar: "يوليو 25", shipments: 39, delivered: 36 },
  { month: "Aug 2025", ar: "أغسطس 25", shipments: 51, delivered: 46 },
  { month: "Sep 2025", ar: "سبتمبر 25",shipments: 47, delivered: 43 },
  { month: "Oct 2025", ar: "أكتوبر 25",shipments: 58, delivered: 52 },
  { month: "Nov 2025", ar: "نوفمبر 25",shipments: 62, delivered: 55 },
  { month: "Dec 2025", ar: "ديسمبر 25",shipments: 71, delivered: 63 },
  { month: "Jan 2026", ar: "يناير 26", shipments: 65, delivered: 59 },
  { month: "Feb 2026", ar: "فبراير 26",shipments: 68, delivered: 61 },
  { month: "Mar 2026", ar: "مارس 26",  shipments: 56, delivered: 12 },
]

// ─── Shipment status distribution (pie/donut) ────────────────────────────────
export const STATUS_DISTRIBUTION = [
  { status: "pending",       ar: "في الانتظار",           count: 8,  color: "#71717a" },
  { status: "assigned",      ar: "مُعيَّن",                count: 7,  color: "#3b82f6" },
  { status: "picked_up",     ar: "تم الاستلام",            count: 6,  color: "#8b5cf6" },
  { status: "in_transit",    ar: "في الطريق",              count: 12, color: "#f59e0b" },
  { status: "at_checkpoint", ar: "عند نقطة التفتيش",       count: 5,  color: "#f97316" },
  { status: "delivered",     ar: "تم التسليم",             count: 12, color: "#22c55e" },
  { status: "exception",     ar: "استثناء",                count: 3,  color: "#ef4444" },
  { status: "cancelled",     ar: "ملغى",                   count: 3,  color: "#dc2626" },
]

// ─── Cargo type breakdown ─────────────────────────────────────────────────────
export const CARGO_TYPE_BREAKDOWN = [
  { type: "general",      ar: "عام",        count: 26, color: "#0d9488" },
  { type: "refrigerated", ar: "مبرد",       count: 5,  color: "#06b6d4" },
  { type: "hazardous",    ar: "خطر",        count: 9,  color: "#ef4444" },
  { type: "electronics",  ar: "إلكترونيات", count: 8,  color: "#3b82f6" },
  { type: "fragile",      ar: "هش",         count: 6,  color: "#a855f7" },
  { type: "documents",    ar: "وثائق",      count: 2,  color: "#64748b" },
]

// ─── Regional activity (by governorate) ─────────────────────────────────────
export const REGIONAL_ACTIVITY = [
  { region: "دمشق",       regionEn: "Damascus",    shipments: 14, active: 6,  delivered: 5,  lat: 33.5138, lng: 36.2765 },
  { region: "حلب",        regionEn: "Aleppo",      shipments: 11, active: 5,  delivered: 4,  lat: 36.2021, lng: 37.1343 },
  { region: "حمص",        regionEn: "Homs",        shipments: 9,  active: 4,  delivered: 3,  lat: 34.7324, lng: 36.7137 },
  { region: "اللاذقية",   regionEn: "Latakia",     shipments: 7,  active: 3,  delivered: 2,  lat: 35.5318, lng: 35.7914 },
  { region: "دير الزور",  regionEn: "Deir ez-Zor", shipments: 6,  active: 3,  delivered: 2,  lat: 35.3357, lng: 40.1416 },
  { region: "القامشلي",   regionEn: "Qamishli",    shipments: 5,  active: 2,  delivered: 2,  lat: 37.0514, lng: 41.2277 },
  { region: "حماة",       regionEn: "Hama",        shipments: 5,  active: 2,  delivered: 2,  lat: 35.1318, lng: 36.7512 },
  { region: "طرطوس",      regionEn: "Tartus",      shipments: 4,  active: 2,  delivered: 1,  lat: 34.8888, lng: 35.8872 },
  { region: "الرقة",      regionEn: "Raqqa",       shipments: 3,  active: 1,  delivered: 1,  lat: 35.9525, lng: 39.0126 },
  { region: "درعا",       regionEn: "Daraa",       shipments: 4,  active: 2,  delivered: 1,  lat: 32.6189, lng: 36.1021 },
  { region: "السويداء",   regionEn: "Suwayda",     shipments: 2,  active: 1,  delivered: 1,  lat: 32.7085, lng: 36.5648 },
  { region: "إدلب",       regionEn: "Idlib",       shipments: 3,  active: 2,  delivered: 1,  lat: 35.9308, lng: 36.6338 },
]

// ─── Carrier performance (top 8) ─────────────────────────────────────────────
export const CARRIER_PERFORMANCE = [
  { carrierId: "c-002", name: "شركة دمشق للنقل",         nameEn: "Damascus Transport",    completedThisMonth: 7, onTimeRate: 97, rating: 4.9 },
  { carrierId: "c-001", name: "نقل الفرات",               nameEn: "Euphrates Transport",   completedThisMonth: 6, onTimeRate: 95, rating: 4.7 },
  { carrierId: "c-004", name: "نقل الساحل السوري",        nameEn: "Syrian Coast Transport",completedThisMonth: 5, onTimeRate: 93, rating: 4.6 },
  { carrierId: "c-003", name: "الوسط للنقل السريع",       nameEn: "Central Express",       completedThisMonth: 4, onTimeRate: 91, rating: 4.4 },
  { carrierId: "c-005", name: "شركة جنوب سوريا للشحن",   nameEn: "South Syria Freight",   completedThisMonth: 3, onTimeRate: 90, rating: 4.3 },
  { carrierId: "c-007", name: "شمال شرق للنقل",           nameEn: "Northeast Transport",   completedThisMonth: 3, onTimeRate: 88, rating: 4.2 },
  { carrierId: "c-006", name: "نقليات الشمال الغربي",     nameEn: "Northwest Logistics",   completedThisMonth: 2, onTimeRate: 85, rating: 4.1 },
  { carrierId: "c-008", name: "الهلال للنقل المتخصص",     nameEn: "Crescent Specialized",  completedThisMonth: 1, onTimeRate: 78, rating: 3.9 },
]

// ─── Weekly exceptions trend (last 8 weeks) ──────────────────────────────────
export const WEEKLY_EXCEPTIONS = [
  { week: "أسبوع 1",  weekEn: "Wk 1",  exceptions: 2 },
  { week: "أسبوع 2",  weekEn: "Wk 2",  exceptions: 1 },
  { week: "أسبوع 3",  weekEn: "Wk 3",  exceptions: 4 },
  { week: "أسبوع 4",  weekEn: "Wk 4",  exceptions: 2 },
  { week: "أسبوع 5",  weekEn: "Wk 5",  exceptions: 3 },
  { week: "أسبوع 6",  weekEn: "Wk 6",  exceptions: 1 },
  { week: "أسبوع 7",  weekEn: "Wk 7",  exceptions: 5 },
  { week: "أسبوع 8",  weekEn: "Wk 8 (هذا الأسبوع)", exceptions: 3 },
]

// ─── Recent platform activity feed ───────────────────────────────────────────
export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "act-001",
    type: "exception_raised",
    description: "استثناء: عطل ميكانيكي للشحنة NCMP-2026-00051",
    descriptionEn: "Exception: Mechanical breakdown for NCMP-2026-00051",
    timestamp: "2026-03-29T11:00:00Z",
    relatedId: "NCMP-2026-00051",
  },
  {
    id: "act-002",
    type: "shipment_created",
    description: "شحنة جديدة: NCMP-2026-00038 من دير الزور إلى دمشق",
    descriptionEn: "New shipment: NCMP-2026-00038 Deir ez-Zor → Damascus",
    timestamp: "2026-03-29T09:30:00Z",
    relatedId: "NCMP-2026-00038",
  },
  {
    id: "act-003",
    type: "status_changed",
    description: "NCMP-2026-00029: تم تعيين ناقل — شمال شرق للنقل",
    descriptionEn: "NCMP-2026-00029: Carrier assigned — Northeast Transport",
    timestamp: "2026-03-29T10:00:00Z",
    relatedId: "NCMP-2026-00029",
  },
  {
    id: "act-004",
    type: "shipment_created",
    description: "شحنة جديدة: NCMP-2026-00037 من الرقة إلى حلب",
    descriptionEn: "New shipment: NCMP-2026-00037 Raqqa → Aleppo",
    timestamp: "2026-03-29T08:30:00Z",
    relatedId: "NCMP-2026-00037",
  },
  {
    id: "act-005",
    type: "shipment_delivered",
    description: "تم تسليم الشحنة NCMP-2026-00050 في طرطوس",
    descriptionEn: "Shipment NCMP-2026-00050 delivered in Tartus",
    timestamp: "2026-03-26T11:00:00Z",
    relatedId: "NCMP-2026-00050",
  },
  {
    id: "act-006",
    type: "exception_raised",
    description: "استثناء: تأخير جمركي للشحنة NCMP-2026-00052",
    descriptionEn: "Exception: Customs delay for NCMP-2026-00052",
    timestamp: "2026-03-25T13:00:00Z",
    relatedId: "NCMP-2026-00052",
  },
  {
    id: "act-007",
    type: "shipment_delivered",
    description: "تم تسليم الشحنة NCMP-2026-00048 في دمشق",
    descriptionEn: "Shipment NCMP-2026-00048 delivered in Damascus",
    timestamp: "2026-03-24T12:30:00Z",
    relatedId: "NCMP-2026-00048",
  },
  {
    id: "act-008",
    type: "carrier_joined",
    description: "انضم ناقل جديد إلى المنصة: الهلال للنقل المتخصص",
    descriptionEn: "New carrier joined: Crescent Specialized Transport",
    timestamp: "2026-03-24T09:00:00Z",
    relatedId: "c-008",
  },
  {
    id: "act-009",
    type: "status_changed",
    description: "NCMP-2026-00013: عند نقطة تفتيش حمص الشمال",
    descriptionEn: "NCMP-2026-00013: At checkpoint — Homs North",
    timestamp: "2026-03-28T09:30:00Z",
    relatedId: "NCMP-2026-00013",
  },
  {
    id: "act-010",
    type: "shipment_delivered",
    description: "تم تسليم الشحنة NCMP-2026-00044 في السويداء",
    descriptionEn: "Shipment NCMP-2026-00044 delivered in Suwayda",
    timestamp: "2026-03-23T15:00:00Z",
    relatedId: "NCMP-2026-00044",
  },
  {
    id: "act-011",
    type: "exception_raised",
    description: "استثناء: تسرب في حاوية الشحنة NCMP-2026-00053",
    descriptionEn: "Exception: Container leak for NCMP-2026-00053",
    timestamp: "2026-03-24T08:00:00Z",
    relatedId: "NCMP-2026-00053",
  },
  {
    id: "act-012",
    type: "shipment_created",
    description: "شحنة جديدة: NCMP-2026-00034 طاقة شمسية من دمشق إلى القامشلي",
    descriptionEn: "New shipment: NCMP-2026-00034 Solar panels Damascus → Qamishli",
    timestamp: "2026-03-29T11:00:00Z",
    relatedId: "NCMP-2026-00034",
  },
]

// ─── Shipper-specific KPIs (for sh-001 demo user) ────────────────────────────
export const SHIPPER_KPIS = {
  totalShipments: 5,
  activeShipments: 3,
  deliveredThisMonth: 1,
  pendingMatching: 0,
  exceptions: 0,
  totalSpend: 15_100_000,
  avgDeliveryDays: 3.1,
}

// ─── Carrier-specific KPIs (for c-002 demo carrier) ──────────────────────────
export const CARRIER_KPIS = {
  availableLoads: 8,
  activeShipments: 3,
  completedThisMonth: 7,
  totalDrivers: 20,
  availableDrivers: 6,
  onTripDrivers: 8,
  offlineDrivers: 6,
  rating: 4.9,
  revenue: 22_500_000,
}
