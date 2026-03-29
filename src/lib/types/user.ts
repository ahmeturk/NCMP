export type UserRole =
  | "shipper"
  | "carrier"
  | "operator"
  | "government"

export interface User {
  id: string
  name: string
  nameAr: string
  email: string
  role: UserRole
  avatar?: string
}

export const ROLE_LABELS: Record<UserRole, { ar: string; en: string }> = {
  shipper: { ar: "الشاحن", en: "Shipper" },
  carrier: { ar: "الناقل", en: "Carrier" },
  operator: { ar: "مشغل المنصة", en: "Platform Operator" },
  government: { ar: "المراقب الحكومي", en: "Government Monitor" },
}

export const ROLE_PATHS: Record<UserRole, string> = {
  shipper: "/shipper/dashboard",
  carrier: "/carrier/dashboard",
  operator: "/operator/dashboard",
  government: "/government/dashboard",
}
