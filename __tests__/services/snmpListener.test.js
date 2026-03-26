/**
 * Tests for SNMP Trap Listener severity classification
 */

function classifySeverity(oid, varbinds) {
  const oidStr = oid ? oid.toString() : ''
  if (oidStr.includes('.1.3.6.1.6.3.1.1.5.3') || oidStr.includes('linkDown')) return 'critical'
  if (oidStr.includes('.1.3.6.1.6.3.1.1.5.4') || oidStr.includes('linkUp')) return 'info'
  if (oidStr.includes('coldStart') || oidStr.includes('warmStart')) return 'warning'

  for (const vb of varbinds || []) {
    const val = String(vb.value || '').toLowerCase()
    if (val.includes('critical') || val.includes('failure') || val.includes('down')) return 'critical'
    if (val.includes('warning') || val.includes('degraded')) return 'warning'
  }

  return 'info'
}

describe('SNMP Trap Severity Classification', () => {
  test('should classify linkDown as critical', () => {
    expect(classifySeverity('.1.3.6.1.6.3.1.1.5.3', [])).toBe('critical')
  })

  test('should classify linkDown text as critical', () => {
    expect(classifySeverity('linkDown', [])).toBe('critical')
  })

  test('should classify linkUp as info', () => {
    expect(classifySeverity('.1.3.6.1.6.3.1.1.5.4', [])).toBe('info')
  })

  test('should classify linkUp text as info', () => {
    expect(classifySeverity('linkUp', [])).toBe('info')
  })

  test('should classify coldStart as warning', () => {
    expect(classifySeverity('coldStart', [])).toBe('warning')
  })

  test('should classify warmStart as warning', () => {
    expect(classifySeverity('warmStart', [])).toBe('warning')
  })

  test('should detect critical from varbind values', () => {
    const varbinds = [{ oid: '1.3.6.1', value: 'Power failure detected' }]
    expect(classifySeverity('1.3.6.1.99', varbinds)).toBe('critical')
  })

  test('should detect warning from varbind values', () => {
    const varbinds = [{ oid: '1.3.6.1', value: 'Signal degraded on port 2' }]
    expect(classifySeverity('1.3.6.1.99', varbinds)).toBe('warning')
  })

  test('should default to info for unknown OIDs', () => {
    expect(classifySeverity('1.3.6.1.99.99.99', [])).toBe('info')
  })

  test('should handle null OID gracefully', () => {
    expect(classifySeverity(null, [])).toBe('info')
  })

  test('should handle null varbinds gracefully', () => {
    expect(classifySeverity('1.3.6.1.99', null)).toBe('info')
  })

  test('should detect down status in varbinds', () => {
    const varbinds = [{ oid: '1.3.6.1', value: 'Interface eth0 is down' }]
    expect(classifySeverity('1.3.6.1.2.1', varbinds)).toBe('critical')
  })
})
