'use client'

export default function StatsBar({ towers, traps }) {
  const activeTowers = towers.filter(t => t.status === 'online').length
  const criticalTraps = traps.filter(t => t.severity === 'critical').length
  const warningTraps = traps.filter(t => t.severity === 'warning').length

  const stats = [
    { label: 'Total Towers', value: towers.length, color: 'text-accent' },
    { label: 'Online', value: activeTowers, color: 'text-green-400' },
    { label: 'Offline', value: towers.length - activeTowers, color: 'text-red-400' },
    { label: 'Critical Alerts', value: criticalTraps, color: 'text-red-400' },
    { label: 'Warnings', value: warningTraps, color: 'text-yellow-400' },
    { label: 'Total Traps (24h)', value: traps.length, color: 'text-gray-300' },
  ]

  return (
    <div className="bg-primary border-b border-gray-700 px-6 py-3 flex gap-8">
      {stats.map(stat => (
        <div key={stat.label} className="flex items-center gap-2">
          <span className={`text-xl font-bold ${stat.color}`}>{stat.value}</span>
          <span className="text-xs text-gray-400">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
