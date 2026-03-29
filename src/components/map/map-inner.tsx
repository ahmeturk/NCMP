"use client"

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix Leaflet default icon issue in webpack/Next.js
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
})

interface MapMarker {
  id: string
  lat: number
  lng: number
  label: string
  type: "origin" | "destination" | "current" | "checkpoint"
}

interface MapInnerProps {
  markers: MapMarker[]
  center?: [number, number]
  zoom?: number
  height?: string
  showRoute?: boolean
}

// Center of Syria as default
const SYRIA_CENTER: [number, number] = [34.8, 38.9]
const DEFAULT_ZOOM = 6

export default function MapInner({
  markers,
  center = SYRIA_CENTER,
  zoom = DEFAULT_ZOOM,
  height = "400px",
  showRoute = false,
}: MapInnerProps) {
  const routePositions: [number, number][] = markers.map((m) => [m.lat, m.lng])

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height, width: "100%" }}
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {markers.map((marker) => (
        <Marker key={marker.id} position={[marker.lat, marker.lng]}>
          <Popup>{marker.label}</Popup>
        </Marker>
      ))}

      {showRoute && markers.length >= 2 && (
        <Polyline positions={routePositions} pathOptions={{ color: "#0D9488", weight: 3 }} />
      )}
    </MapContainer>
  )
}
