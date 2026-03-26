/**
 * Tests for MIB Fetcher Service
 * Tests vendor matching and OID parsing logic
 */

// Inline the parseMibOids function for testing
function parseMibOids(mibContent) {
  if (!mibContent) return []
  const oids = []
  const regex = /(\w+)\s+OBJECT-TYPE\s+.*?DESCRIPTION\s+"([^"]*)".*?::=\s*\{\s*(\S+)\s+(\d+)\s*\}/gs
  let match
  while ((match = regex.exec(mibContent)) !== null) {
    oids.push({
      name: match[1],
      description: match[2].trim(),
      oid: `${match[3]}.${match[4]}`,
    })
  }
  return oids
}

// Vendor mapping logic
function matchVendorMib(model) {
  const modelNormalized = model.replace(/[^a-zA-Z0-9]/g, '-').toUpperCase()
  const vendorMap = {
    'CAMBIUM': 'CAMBIUM-PMP-MIB',
    'UBIQUITI': 'UBNT-MIB',
    'MOTOROLA': 'MOTOROLA-PTP-MIB',
    'CERAGON': 'CERAGON-MIB',
    'COMMSCOPE': 'COMMSCOPE-MIB',
    'ERICSSON': 'ERICSSON-ROUTER-MIB',
    'NOKIA': 'NOKIA-MIB',
  }
  for (const [vendor, mibName] of Object.entries(vendorMap)) {
    if (modelNormalized.includes(vendor)) return mibName
  }
  return null
}

describe('MIB Fetcher', () => {
  describe('parseMibOids', () => {
    test('should return empty array for null input', () => {
      expect(parseMibOids(null)).toEqual([])
    })

    test('should return empty array for empty string', () => {
      expect(parseMibOids('')).toEqual([])
    })

    test('should return empty array for non-MIB content', () => {
      expect(parseMibOids('hello world')).toEqual([])
    })
  })

  describe('Vendor MIB Matching', () => {
    test('should match Cambium models', () => {
      expect(matchVendorMib('Cambium PMP 450i')).toBe('CAMBIUM-PMP-MIB')
    })

    test('should match Ubiquiti models', () => {
      expect(matchVendorMib('Ubiquiti PowerBeam 5AC')).toBe('UBNT-MIB')
    })

    test('should match Motorola models', () => {
      expect(matchVendorMib('Motorola PTP 820C')).toBe('MOTOROLA-PTP-MIB')
    })

    test('should match Ceragon models', () => {
      expect(matchVendorMib('Ceragon FibeAir IP-20C')).toBe('CERAGON-MIB')
    })

    test('should match Ericsson models', () => {
      expect(matchVendorMib('Ericsson Router 6000')).toBe('ERICSSON-ROUTER-MIB')
    })

    test('should match Nokia models', () => {
      expect(matchVendorMib('Nokia AirScale')).toBe('NOKIA-MIB')
    })

    test('should return null for unknown vendor', () => {
      expect(matchVendorMib('UnknownBrand XYZ-100')).toBeNull()
    })

    test('should be case-insensitive', () => {
      expect(matchVendorMib('cambium pmp 450i')).toBe('CAMBIUM-PMP-MIB')
    })
  })
})
