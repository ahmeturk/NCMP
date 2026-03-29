import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"

export interface MapMarker {
  id: string
  lat: number
  lng: number
  label: string
  type: "origin" | "destination" | "current" | "checkpoint"
}

export interface ShipmentMapProps {
  markers: MapMarker[]
  center?: [number, number]
  zoom?: number
  height?: string
  showRoute?: boolean
}

// Loading placeholder rendered at the same height as the map container
function MapLoadingFallback({ height }: { height: string }) {
  return <Skeleton className="w-full h-full rounded-md" style={{ height }} />
}

const MapInner = dynamic(() => import("./map-inner"), { ssr: false })

export function ShipmentMap({
  markers,
  center,
  zoom,
  height = "400px",
  showRoute = false,
}: ShipmentMapProps) {
  return (
    <div className="w-full overflow-hidden rounded-md border" style={{ height }}>
      {/* MapInner is loaded client-side only; show skeleton while JS loads */}
      <MapInner
        markers={markers}
        center={center}
        zoom={zoom}
        height={height}
        showRoute={showRoute}
      />
    </div>
  )
}
