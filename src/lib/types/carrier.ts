export interface Carrier {
  id: string
  name: string
  nameEn: string
  licenseNumber: string
  fleet: { trucks: number; vans: number }
  rating: number
  totalShipments: number
  activeShipments: number
  region: string
  status: "active" | "suspended"
  joinedAt: string
  phone: string
  email: string
}
