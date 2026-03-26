import axios from 'axios'

const MIB_SOURCES = [
  'https://raw.githubusercontent.com/librenms/librenms/master/mibs/',
  'https://raw.githubusercontent.com/net-snmp/net-snmp/master/mibs/',
]

/**
 * Fetch MIB file for a given hardware model
 * Searches known MIB repositories for matching files
 */
export async function fetchMibForModel(model) {
  const modelNormalized = model.replace(/[^a-zA-Z0-9]/g, '-').toUpperCase()

  for (const source of MIB_SOURCES) {
    try {
      const res = await axios.get(`${source}${modelNormalized}-MIB.txt`, { timeout: 10000 })
      if (res.status === 200 && res.data) {
        return {
          success: true,
          mibFile: `${modelNormalized}-MIB`,
          content: res.data,
          source,
        }
      }
    } catch {
      continue
    }
  }

  // Fallback: search common vendor MIBs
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
    if (modelNormalized.includes(vendor)) {
      return {
        success: true,
        mibFile: mibName,
        content: null,
        source: 'vendor-map',
        note: `Matched vendor ${vendor}`,
      }
    }
  }

  return {
    success: false,
    mibFile: null,
    error: `No MIB found for model: ${model}`,
  }
}

/**
 * Parse OIDs from MIB file content
 */
export function parseMibOids(mibContent) {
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
