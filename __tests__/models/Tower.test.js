import mongoose from 'mongoose'

// Mock Tower schema for unit testing
const HardwareSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  ip: { type: String, required: true },
  mibFile: { type: String, default: null },
})

const TowerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ip: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  status: { type: String, enum: ['online', 'offline', 'unknown'], default: 'unknown' },
  hardware: [HardwareSchema],
  createdAt: { type: Date, default: Date.now },
})

const Tower = mongoose.models.Tower || mongoose.model('Tower', TowerSchema)

describe('Tower Model', () => {
  test('should create a valid tower', () => {
    const tower = new Tower({
      name: 'Test Tower #1',
      ip: '10.0.1.1',
      latitude: 32.7767,
      longitude: -96.7970,
    })
    expect(tower.name).toBe('Test Tower #1')
    expect(tower.ip).toBe('10.0.1.1')
    expect(tower.latitude).toBe(32.7767)
    expect(tower.longitude).toBe(-96.7970)
    expect(tower.status).toBe('unknown')
  })

  test('should default status to unknown', () => {
    const tower = new Tower({
      name: 'Test Tower',
      ip: '10.0.0.1',
      latitude: 33.0,
      longitude: -97.0,
    })
    expect(tower.status).toBe('unknown')
  })

  test('should accept hardware array', () => {
    const tower = new Tower({
      name: 'Tower With Hardware',
      ip: '10.0.2.1',
      latitude: 35.0,
      longitude: -97.5,
      hardware: [
        { name: 'Cambium PMP 450i', model: 'PMP450i', ip: '10.0.2.10' },
        { name: 'Ubiquiti PowerBeam', model: 'PBE-5AC', ip: '10.0.2.11' },
      ],
    })
    expect(tower.hardware).toHaveLength(2)
    expect(tower.hardware[0].name).toBe('Cambium PMP 450i')
    expect(tower.hardware[1].model).toBe('PBE-5AC')
  })

  test('should reject invalid status values', async () => {
    const tower = new Tower({
      name: 'Bad Tower',
      ip: '10.0.3.1',
      latitude: 30.0,
      longitude: -97.0,
      status: 'invalid_status',
    })
    const error = tower.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.status).toBeDefined()
  })

  test('should require name field', async () => {
    const tower = new Tower({
      ip: '10.0.4.1',
      latitude: 30.0,
      longitude: -97.0,
    })
    const error = tower.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.name).toBeDefined()
  })

  test('should require IP field', async () => {
    const tower = new Tower({
      name: 'No IP Tower',
      latitude: 30.0,
      longitude: -97.0,
    })
    const error = tower.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.ip).toBeDefined()
  })

  test('should require latitude and longitude', async () => {
    const tower = new Tower({
      name: 'No Coords',
      ip: '10.0.5.1',
    })
    const error = tower.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.latitude).toBeDefined()
    expect(error.errors.longitude).toBeDefined()
  })

  test('hardware should default mibFile to null', () => {
    const tower = new Tower({
      name: 'Tower',
      ip: '10.0.6.1',
      latitude: 33.0,
      longitude: -97.0,
      hardware: [{ name: 'Device', model: 'ABC-123', ip: '10.0.6.10' }],
    })
    expect(tower.hardware[0].mibFile).toBeNull()
  })
})
