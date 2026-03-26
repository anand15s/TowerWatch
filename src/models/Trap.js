import mongoose from 'mongoose'

const TrapSchema = new mongoose.Schema({
  sourceIp: { type: String, required: true },
  towerName: { type: String, default: 'Unknown' },
  towerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tower', default: null },
  oid: { type: String, required: true },
  message: { type: String, default: '' },
  severity: { type: String, enum: ['critical', 'warning', 'info'], default: 'info' },
  rawData: { type: mongoose.Schema.Types.Mixed, default: {} },
  timestamp: { type: Date, default: Date.now },
  acknowledged: { type: Boolean, default: false },
})

TrapSchema.index({ timestamp: -1 })
TrapSchema.index({ sourceIp: 1 })
TrapSchema.index({ severity: 1 })

export default mongoose.models.Trap || mongoose.model('Trap', TrapSchema)
