'use client'

import { useState } from 'react'
import { Radio, Wifi, WifiOff, ChevronDown, ChevronRight } from 'lucide-react'

export default function TowerList({ towers, onRefresh }) {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-light">All Towers ({towers.length})</h2>
        <button onClick={onRefresh} className="btn-secondary text-sm">Refresh</button>
      </div>

      {towers.length === 0 ? (
        <div className="card text-center py-12 text-gray-400">
          <Radio className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No towers added yet. Click "Add Tower" to get started.</p>
        </div>
      ) : (
        towers.map(tower => (
          <div key={tower._id} className="card">
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setExpandedId(expandedId === tower._id ? null : tower._id)}
            >
              <div className="flex items-center gap-4">
                {tower.status === 'online' ? (
                  <Wifi className="w-5 h-5 text-accent" />
                ) : (
                  <WifiOff className="w-5 h-5 text-red-400" />
                )}
                <div>
                  <h3 className="font-semibold text-light">{tower.name}</h3>
                  <p className="text-sm text-gray-400">IP: {tower.ip} | Lat: {tower.latitude}, Lng: {tower.longitude}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  tower.status === 'online' ? 'bg-accent/20 text-accent' : 'bg-red-400/20 text-red-400'
                }`}>
                  {tower.status}
                </span>
                {expandedId === tower._id ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </div>
            </div>

            {expandedId === tower._id && tower.hardware && (
              <div className="mt-4 border-t border-gray-700 pt-4">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Hardware ({tower.hardware.length})</h4>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-400 text-left">
                      <th className="pb-2">Name</th>
                      <th className="pb-2">Model</th>
                      <th className="pb-2">IP</th>
                      <th className="pb-2">MIB</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tower.hardware.map((hw, i) => (
                      <tr key={i} className="border-t border-gray-800">
                        <td className="py-2 text-light">{hw.name}</td>
                        <td className="py-2 text-gray-300">{hw.model}</td>
                        <td className="py-2 text-gray-300">{hw.ip}</td>
                        <td className="py-2 text-accent text-xs">{hw.mibFile || 'Pending...'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}
