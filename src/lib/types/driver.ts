export interface Driver {
  id: string
  name: string
  phone: string
  licenseNumber: string
  carrierId: string
  carrierName: string
  currentLocation?: { lat: number; lng: number; city: string }
  status: "available" | "on_trip" | "offline"
  totalTrips: number
  rating: number
  joinedAt: string
}
