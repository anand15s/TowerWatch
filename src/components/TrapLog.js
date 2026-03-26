'use client'

import { AlertTriangle, AlertCircle, Info } from 'lucide-react'
import { format } from 'date-fns'

const severityConfig = {
  critical: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-400/10' },
  warning: { icon: AlertCircle, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-400/10' },
}

export default function TrapLog({ traps }) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-light mb-4">SNMP Trap Log ({traps.length})</h2>

      {traps.length === 0 ? (
        <div className="card text-center py-12 text-gray-400">
          <AlertTriangle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No SNMP traps received yet. The listener is active and monitoring.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {traps.map(trap => {
            const config = severityConfig[trap.severity] || severityConfig.info
            const Icon = config.icon
            return (
              <div key={trap._id} className={`card flex items-start gap-4 ${config.bg}`}>
                <Icon className={`w-5 h-5 mt-0.5 ${config.color}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-light">{trap.oid}</span>
                    <span className="text-xs text-gray-400">
                      {trap.timestamp ? format(new Date(trap.timestamp), 'MMM d, HH:mm:ss') : 'Unknown'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mt-1">{trap.message}</p>
                  <div className="flex gap-4 mt-2 text-xs text-gray-400">
                    <span>Source: {trap.sourceIp}</span>
                    <span>Tower: {trap.towerName || 'Unknown'}</span>
                    <span>OID: {trap.oid}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
