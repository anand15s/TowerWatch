'use client'

import { Map, Radio, AlertTriangle, Settings } from 'lucide-react'

const navItems = [
  { id: 'map', label: 'Tower Map', icon: Map },
  { id: 'towers', label: 'Towers', icon: Radio },
  { id: 'traps', label: 'SNMP Traps', icon: AlertTriangle },
]

export default function Sidebar({ activeView, onViewChange }) {
  return (
    <aside className="w-64 bg-secondary border-r border-gray-700 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Radio className="w-6 h-6 text-dark" />
          </div>
          <div>
            <h2 className="font-bold text-light">TowerWatch</h2>
            <p className="text-xs text-gray-400">TX & OK Region</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeView === item.id
                  ? 'bg-accent/10 text-accent border border-accent/30'
                  : 'text-gray-400 hover:text-light hover:bg-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-light rounded-lg hover:bg-primary transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </button>
      </div>
    </aside>
  )
}
