'use client'

import { useState } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'

export default function AddTowerModal({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    latitude: '',
    longitude: '',
    hardware: [{ name: '', model: '', ip: '' }],
  })

  const addHardware = () => {
    setFormData(prev => ({
      ...prev,
      hardware: [...prev.hardware, { name: '', model: '', ip: '' }],
    }))
  }

  const removeHardware = (index) => {
    setFormData(prev => ({
      ...prev,
      hardware: prev.hardware.filter((_, i) => i !== index),
    }))
  }

  const updateHardware = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      hardware: prev.hardware.map((hw, i) => i === index ? { ...hw, [field]: value } : hw),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      latitude: parseFloat(formData.latitude),
      longitude: parseFloat(formData.longitude),
    })
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-primary rounded-xl border border-gray-700 w-full max-w-2xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-light">Add New Tower</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-light">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tower Name</label>
              <input
                type="text" required
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-dark border border-gray-600 rounded-lg px-4 py-2 text-light focus:border-accent focus:outline-none"
                placeholder="e.g., Tower #42 - Dallas"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tower IP Address</label>
              <input
                type="text" required
                value={formData.ip}
                onChange={e => setFormData(prev => ({ ...prev, ip: e.target.value }))}
                className="w-full bg-dark border border-gray-600 rounded-lg px-4 py-2 text-light focus:border-accent focus:outline-none"
                placeholder="e.g., 192.168.1.100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Latitude</label>
              <input
                type="number" step="any" required
                value={formData.latitude}
                onChange={e => setFormData(prev => ({ ...prev, latitude: e.target.value }))}
                className="w-full bg-dark border border-gray-600 rounded-lg px-4 py-2 text-light focus:border-accent focus:outline-none"
                placeholder="e.g., 32.7767"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Longitude</label>
              <input
                type="number" step="any" required
                value={formData.longitude}
                onChange={e => setFormData(prev => ({ ...prev, longitude: e.target.value }))}
                className="w-full bg-dark border border-gray-600 rounded-lg px-4 py-2 text-light focus:border-accent focus:outline-none"
                placeholder="e.g., -96.7970"
              />
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-300">Mounted Hardware</h3>
              <button type="button" onClick={addHardware} className="flex items-center gap-1 text-accent text-sm hover:text-cyan-300">
                <Plus className="w-4 h-4" /> Add Device
              </button>
            </div>

            {formData.hardware.map((hw, i) => (
              <div key={i} className="grid grid-cols-4 gap-3 mb-2">
                <input
                  type="text" placeholder="Device name"
                  value={hw.name}
                  onChange={e => updateHardware(i, 'name', e.target.value)}
                  className="bg-dark border border-gray-600 rounded-lg px-3 py-2 text-sm text-light focus:border-accent focus:outline-none"
                />
                <input
                  type="text" placeholder="Model number"
                  value={hw.model}
                  onChange={e => updateHardware(i, 'model', e.target.value)}
                  className="bg-dark border border-gray-600 rounded-lg px-3 py-2 text-sm text-light focus:border-accent focus:outline-none"
                />
                <input
                  type="text" placeholder="Device IP"
                  value={hw.ip}
                  onChange={e => updateHardware(i, 'ip', e.target.value)}
                  className="bg-dark border border-gray-600 rounded-lg px-3 py-2 text-sm text-light focus:border-accent focus:outline-none"
                />
                <button type="button" onClick={() => removeHardware(i)} className="text-red-400 hover:text-red-300 flex items-center justify-center">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1">Add Tower & Fetch MIBs</button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
