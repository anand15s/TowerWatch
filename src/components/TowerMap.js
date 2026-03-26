'use client'

import { useEffect, useRef } from 'react'

export default function TowerMap({ towers }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const initMap = async () => {
      const L = (await import('leaflet')).default
      await import('leaflet/dist/leaflet.css')

      if (mapInstanceRef.current) return

      // Center on TX/OK region
      const map = L.map(mapRef.current).setView([33.5, -98.5], 6)
      mapInstanceRef.current = map

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map)

      // Add tower markers
      towers.forEach(tower => {
        if (!tower.latitude || !tower.longitude) return

        const color = tower.status === 'online' ? '#00bcd4' : '#ef4444'
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="width:14px;height:14px;background:${color};border:2px solid #fff;border-radius:50%;box-shadow:0 0 8px ${color}"></div>`,
          iconSize: [14, 14],
        })

        L.marker([tower.latitude, tower.longitude], { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Inter,sans-serif;">
              <strong>${tower.name}</strong><br/>
              IP: ${tower.ip}<br/>
              Status: <span style="color:${color}">${tower.status}</span><br/>
              Hardware: ${tower.hardware?.length || 0} devices
            </div>
          `)
      })
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [towers])

  return (
    <div className="card h-full">
      <h2 className="text-lg font-semibold text-light mb-4">Tower Map — Texas & Oklahoma</h2>
      <div ref={mapRef} className="w-full h-[calc(100%-3rem)] rounded-lg" />
    </div>
  )
}
