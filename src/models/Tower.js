import mongoose from 'mongoose'

const HardwareSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  ip: { type: String, required: true },
  mibFile: { type: String, default: null },
  mibOids: [{ oid: String, name: String, description: String }],
  lastPolled: { type: Date, default: null },
})

const TowerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ip: { type: String, required: true, unique: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  status: { type: String, enum: ['online', 'offline', 'unknown'], default: 'unknown' },
  hardware: [HardwareSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

TowerSchema.pre('save', function (next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.Tower || mongoose.model('Tower', TowerSchema)
