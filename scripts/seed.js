const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/towerwatch'

const sampleTowers = [
  {
    name: 'Tower #1 - Dallas North',
    ip: '10.0.1.1',
    latitude: 32.9486,
    longitude: -96.7299,
    status: 'online',
    hardware: [
      { name: 'Cambium PMP 450i', model: 'PMP450i', ip: '10.0.1.10', mibFile: 'CAMBIUM-PMP-MIB' },
      { name: 'Ubiquiti PowerBeam', model: 'PBE-5AC-620', ip: '10.0.1.11', mibFile: 'UBNT-MIB' },
    ],
  },
  {
    name: 'Tower #2 - Oklahoma City',
    ip: '10.0.2.1',
    latitude: 35.4676,
    longitude: -97.5164,
    status: 'online',
    hardware: [
      { name: 'Ceragon FibeAir', model: 'IP-20C', ip: '10.0.2.10', mibFile: 'CERAGON-MIB' },
    ],
  },
  {
    name: 'Tower #3 - Austin',
    ip: '10.0.3.1',
    latitude: 30.2672,
    longitude: -97.7431,
    status: 'offline',
    hardware: [
      { name: 'Motorola PTP 820', model: 'PTP820C', ip: '10.0.3.10', mibFile: 'MOTOROLA-PTP-MIB' },
      { name: 'CommScope Antenna', model: 'VHLP4-11W', ip: '10.0.3.11', mibFile: null },
    ],
  },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  const Tower = mongoose.model('Tower', new mongoose.Schema({}, { strict: false }))
  await Tower.deleteMany({})
  await Tower.insertMany(sampleTowers)
  console.log('Seeded', sampleTowers.length, 'towers')
  await mongoose.disconnect()
}

seed().catch(console.error)
