'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import TowerMap from '@/components/TowerMap'
import TowerList from '@/components/TowerList'
import TrapLog from '@/components/TrapLog'
import AddTowerModal from '@/components/AddTowerModal'
import StatsBar from '@/components/StatsBar'

export default function Dashboard() {
  const [towers, setTowers] = useState([])
  const [traps, setTraps] = useState([])
  const [activeView, setActiveView] = useState('map')
  const [showAddModal, setShowAddModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTowers()
    fetchTraps()
    const interval = setInterval(fetchTraps, 30000) // Poll traps every 30s
    return () => clearInterval(interval)
  }, [])

  async function fetchTowers() {
    try {
      const res = await fetch('/api/towers')
      const data = await res.json()
      setTowers(data.towers || [])
    } catch (err) {
      console.error('Failed to fetch towers:', err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchTraps() {
    try {
      const res = await fetch('/api/traps?limit=50')
      const data = await res.json()
      setTraps(data.traps || [])
    } catch (err) {
      console.error('Failed to fetch traps:', err)
    }
  }

  async function handleAddTower(towerData) {
    try {
      const res = await fetch('/api/towers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(towerData),
      })
      if (res.ok) {
        await fetchTowers()
        setShowAddModal(false)
      }
    } catch (err) {
      console.error('Failed to add tower:', err)
    }
  }

  return (
    <div className="flex h-screen">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-primary border-b border-gray-700 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-accent">TowerWatch</h1>
            <p className="text-sm text-gray-400">Network Surveillance Dashboard</p>
          </div>
          <button onClick={() => setShowAddModal(true)} className="btn-primary">
            + Add Tower
          </button>
        </header>

        <StatsBar towers={towers} traps={traps} />

        <div className="flex-1 overflow-auto p-6">
          {activeView === 'map' && <TowerMap towers={towers} />}
          {activeView === 'towers' && <TowerList towers={towers} onRefresh={fetchTowers} />}
          {activeView === 'traps' && <TrapLog traps={traps} />}
        </div>
      </main>

      {showAddModal && (
        <AddTowerModal
          onSubmit={handleAddTower}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}
