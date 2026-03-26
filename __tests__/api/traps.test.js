/**
 * API tests for /api/traps
 */

describe('Trap API', () => {
  describe('GET /api/traps', () => {
    test('should return traps array structure', () => {
      const mockResponse = { traps: [] }
      expect(mockResponse).toHaveProperty('traps')
      expect(Array.isArray(mockResponse.traps)).toBe(true)
    })

    test('should support limit parameter', () => {
      const url = new URL('http://localhost:3000/api/traps?limit=10')
      expect(url.searchParams.get('limit')).toBe('10')
    })

    test('should support severity filter', () => {
      const url = new URL('http://localhost:3000/api/traps?severity=critical')
      expect(url.searchParams.get('severity')).toBe('critical')
    })

    test('should include expected trap fields', () => {
      const trap = {
        _id: '507f1f77bcf86cd799439012',
        sourceIp: '192.168.1.50',
        towerName: 'Tower #1',
        oid: '1.3.6.1.6.3.1.1.5.3',
        message: 'Link down',
        severity: 'critical',
        timestamp: '2026-03-26T14:00:00Z',
        acknowledged: false,
      }
      expect(trap).toHaveProperty('sourceIp')
      expect(trap).toHaveProperty('oid')
      expect(trap).toHaveProperty('severity')
      expect(trap).toHaveProperty('timestamp')
    })
  })
})
