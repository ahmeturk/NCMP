import dynamic from "next/dynamic"

// SSR-safe dynamic import — Leaflet requires browser APIs
const HeroMapInner = dynamic(() => import("./hero-map-inner"), {
  ssr: false,
  // Transparent fallback so the dark hero gradient shows immediately
  loading: () => <div style={{ width: "100%", height: "100%" }} />,
})

export function HeroMap() {
  return <HeroMapInner />
}
