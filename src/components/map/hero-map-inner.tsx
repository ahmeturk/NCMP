"use client"

import { MapContainer, TileLayer, CircleMarker, Polyline } from "react-leaflet"
import "leaflet/dist/leaflet.css"

// Syria governorates with coordinates and activity weight
const REGIONS = [
  { name: "Damascus",    lat: 33.5138, lng: 36.2765, weight: 14 },
  { name: "Aleppo",      lat: 36.2021, lng: 37.1343, weight: 11 },
  { name: "Homs",        lat: 34.7324, lng: 36.7137, weight: 9  },
  { name: "Latakia",     lat: 35.5318, lng: 35.7914, weight: 7  },
  { name: "Deir ez-Zor", lat: 35.3357, lng: 40.1416, weight: 6  },
  { name: "Qamishli",    lat: 37.0514, lng: 41.2277, weight: 5  },
  { name: "Hama",        lat: 35.1318, lng: 36.7512, weight: 5  },
  { name: "Tartus",      lat: 34.8888, lng: 35.8872, weight: 4  },
  { name: "Raqqa",       lat: 35.9525, lng: 39.0126, weight: 3  },
  { name: "Daraa",       lat: 32.6189, lng: 36.1021, weight: 4  },
  { name: "Suwayda",     lat: 32.7085, lng: 36.5648, weight: 2  },
  { name: "Idlib",       lat: 35.9308, lng: 36.6338, weight: 3  },
]

// Freight network routes (major city-to-city connections)
const NETWORK_ROUTES: [[number, number], [number, number]][] = [
  // Main north–south spine
  [[33.5138, 36.2765], [34.7324, 36.7137]], // Damascus → Homs
  [[34.7324, 36.7137], [35.1318, 36.7512]], // Homs → Hama
  [[35.1318, 36.7512], [36.2021, 37.1343]], // Hama → Aleppo
  // West coast corridor
  [[34.7324, 36.7137], [34.8888, 35.8872]], // Homs → Tartus
  [[34.8888, 35.8872], [35.5318, 35.7914]], // Tartus → Latakia
  [[35.5318, 35.7914], [36.2021, 37.1343]], // Latakia → Aleppo
  // Eastern routes
  [[36.2021, 37.1343], [35.9525, 39.0126]], // Aleppo → Raqqa
  [[35.9525, 39.0126], [35.3357, 40.1416]], // Raqqa → Deir ez-Zor
  [[35.3357, 40.1416], [37.0514, 41.2277]], // Deir ez-Zor → Qamishli
  // Southern
  [[33.5138, 36.2765], [32.6189, 36.1021]], // Damascus → Daraa
  [[32.6189, 36.1021], [32.7085, 36.5648]], // Daraa → Suwayda
  // Northwest
  [[35.1318, 36.7512], [35.9308, 36.6338]], // Hama → Idlib
  [[35.9308, 36.6338], [36.2021, 37.1343]], // Idlib → Aleppo
]

const SYRIA_CENTER: [number, number] = [35.0, 38.3]

export default function HeroMapInner() {
  return (
    <>
      {/* Hide all Leaflet controls — this map is purely decorative */}
      <style>{`
        .ncmp-hero-map .leaflet-control-container,
        .ncmp-hero-map .leaflet-attribution-container {
          display: none !important;
        }
      `}</style>

      {/*
        `isolation: isolate` forces a new compositing layer so Leaflet's
        internal SVG panes (z-index 400-700) cannot escape this container
        and bleed over the overlay divs above it in the page.
      */}
      <div
        className="ncmp-hero-map"
        style={{ width: "100%", height: "100%", isolation: "isolate", overflow: "hidden" }}
      >
        <MapContainer
          center={SYRIA_CENTER}
          zoom={6}
          style={{ width: "100%", height: "100%" }}
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          touchZoom={false}
          doubleClickZoom={false}
          keyboard={false}
          attributionControl={false}
        >
          {/*
            CartoDB Dark Matter tiles — natively dark, no CSS filter needed.
            Free to use, no API key required.
          */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
            subdomains={["a", "b", "c", "d"]}
          />

          {/* Freight network lines */}
          {NETWORK_ROUTES.map((route, i) => (
            <Polyline
              key={i}
              positions={route}
              pathOptions={{
                color: "#2dd4bf",
                weight: 1,
                opacity: 0.25,
                dashArray: "5 7",
              }}
            />
          ))}

          {/* City nodes — sized by activity weight */}
          {REGIONS.map((r) => {
            const radius = r.weight >= 12 ? 7 : r.weight >= 8 ? 6 : r.weight >= 5 ? 5 : 4
            const opacity = r.weight >= 10 ? 1 : r.weight >= 6 ? 0.85 : 0.7
            return (
              <CircleMarker
                key={r.name}
                center={[r.lat, r.lng]}
                radius={radius}
                pathOptions={{
                  fillColor: "#14b8a6",
                  color: "#99f6e4",
                  weight: 1.5,
                  fillOpacity: opacity,
                  opacity: 0.8,
                }}
              />
            )
          })}
        </MapContainer>
      </div>
    </>
  )
}
