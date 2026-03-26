import snmp from 'net-snmp'

const TRAP_PORT = parseInt(process.env.SNMP_TRAP_PORT || '162')

let listener = null
let trapCallback = null

/**
 * Classify trap severity based on OID and varbinds
 */
function classifySeverity(oid, varbinds) {
  const oidStr = oid.toString()

  // Link down, power failure, hardware fault
  if (oidStr.includes('.1.3.6.1.6.3.1.1.5.3') || oidStr.includes('linkDown')) return 'critical'
  if (oidStr.includes('.1.3.6.1.6.3.1.1.5.4') || oidStr.includes('linkUp')) return 'info'
  if (oidStr.includes('coldStart') || oidStr.includes('warmStart')) return 'warning'

  // Check varbinds for severity hints
  for (const vb of varbinds || []) {
    const val = String(vb.value || '').toLowerCase()
    if (val.includes('critical') || val.includes('failure') || val.includes('down')) return 'critical'
    if (val.includes('warning') || val.includes('degraded')) return 'warning'
  }

  return 'info'
}

/**
 * Start the SNMP trap listener
 */
export function startTrapListener(onTrap) {
  if (listener) {
    console.log('[SNMP] Listener already running on port', TRAP_PORT)
    return listener
  }

  trapCallback = onTrap

  const options = {
    port: TRAP_PORT,
    disableAuthorization: true,
    accessControlModelType: snmp.AccessControlModelType.None,
  }

  listener = snmp.createReceiver(options, function (error) {
    if (error) {
      console.error('[SNMP] Receiver error:', error)
    }
  })

  listener.getAuthorizer().addCommunity('public')

  listener.on('trap', function (info) {
    const trap = {
      sourceIp: info.rinfo?.address || 'unknown',
      oid: info.pdu?.enterprise?.toString() || info.pdu?.type?.toString() || 'unknown',
      varbinds: info.pdu?.varbinds || [],
      severity: classifySeverity(info.pdu?.enterprise, info.pdu?.varbinds),
      message: formatTrapMessage(info),
      rawData: info,
      timestamp: new Date(),
    }

    if (trapCallback) trapCallback(trap)
  })

  console.log(`[SNMP] Trap listener started on port ${TRAP_PORT}`)
  return listener
}

function formatTrapMessage(info) {
  const varbinds = info.pdu?.varbinds || []
  if (varbinds.length > 0) {
    return varbinds.map(vb => `${vb.oid}: ${vb.value}`).join('; ')
  }
  return `Trap received from ${info.rinfo?.address || 'unknown'}`
}

export function stopTrapListener() {
  if (listener) {
    listener.close()
    listener = null
    console.log('[SNMP] Trap listener stopped')
  }
}
