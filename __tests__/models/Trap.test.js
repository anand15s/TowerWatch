import mongoose from 'mongoose'

const TrapSchema = new mongoose.Schema({
  sourceIp: { type: String, required: true },
  towerName: { type: String, default: 'Unknown' },
  oid: { type: String, required: true },
  message: { type: String, default: '' },
  severity: { type: String, enum: ['critical', 'warning', 'info'], default: 'info' },
  rawData: { type: mongoose.Schema.Types.Mixed, default: {} },
  timestamp: { type: Date, default: Date.now },
  acknowledged: { type: Boolean, default: false },
})

const Trap = mongoose.models.Trap || mongoose.model('Trap', TrapSchema)

describe('Trap Model', () => {
  test('should create a valid trap', () => {
    const trap = new Trap({
      sourceIp: '192.168.1.50',
      oid: '1.3.6.1.6.3.1.1.5.3',
      message: 'Link down on interface eth0',
      severity: 'critical',
    })
    expect(trap.sourceIp).toBe('192.168.1.50')
    expect(trap.oid).toBe('1.3.6.1.6.3.1.1.5.3')
    expect(trap.severity).toBe('critical')
    expect(trap.acknowledged).toBe(false)
  })

  test('should default severity to info', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1', oid: '1.3.6.1.2.1' })
    expect(trap.severity).toBe('info')
  })

  test('should default towerName to Unknown', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1', oid: '1.3.6.1.2.1' })
    expect(trap.towerName).toBe('Unknown')
  })

  test('should default acknowledged to false', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1', oid: '1.3.6.1.2.1' })
    expect(trap.acknowledged).toBe(false)
  })

  test('should require sourceIp', () => {
    const trap = new Trap({ oid: '1.3.6.1.2.1' })
    const error = trap.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.sourceIp).toBeDefined()
  })

  test('should require oid', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1' })
    const error = trap.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.oid).toBeDefined()
  })

  test('should reject invalid severity', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1', oid: '1.2.3', severity: 'extreme' })
    const error = trap.validateSync()
    expect(error).toBeDefined()
    expect(error.errors.severity).toBeDefined()
  })

  test('should store rawData as mixed type', () => {
    const trap = new Trap({
      sourceIp: '10.0.0.1',
      oid: '1.3.6.1',
      rawData: { varbinds: [{ oid: '1.3.6.1.2', value: 42 }] },
    })
    expect(trap.rawData.varbinds).toHaveLength(1)
    expect(trap.rawData.varbinds[0].value).toBe(42)
  })

  test('should auto-set timestamp', () => {
    const trap = new Trap({ sourceIp: '10.0.0.1', oid: '1.2.3' })
    expect(trap.timestamp).toBeDefined()
    expect(trap.timestamp).toBeInstanceOf(Date)
  })
})
