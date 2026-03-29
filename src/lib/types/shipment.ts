export type ShipmentStatus =
  | "pending"
  | "assigned"
  | "picked_up"
  | "in_transit"
  | "at_checkpoint"
  | "delivered"
  | "cancelled"
  | "exception"

export type CargoType =
  | "general"
  | "fragile"
  | "refrigerated"
  | "hazardous"
  | "documents"
  | "electronics"

export interface GeoLocation {
  city: string
  address: string
  lat: number
  lng: number
}

export interface TimelineEvent {
  id: string
  status: ShipmentStatus
  timestamp: string
  location: string
  note?: string
}

export interface Shipment {
  id: string
  trackingNumber: string
  status: ShipmentStatus
  origin: GeoLocation
  destination: GeoLocation
  shipper: { id: string; name: string; nameEn: string; phone: string }
  carrier: { id: string; name: string } | null
  driver: { id: string; name: string; phone: string } | null
  cargo: { description: string; descriptionEn: string; weight: number; volume?: number; type: CargoType }
  timeline: TimelineEvent[]
  estimatedDelivery: string
  actualDelivery?: string
  createdAt: string
  updatedAt: string
  value: number
}
