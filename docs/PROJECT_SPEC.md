# TowerWatch — Technical Specification

## 1. Executive Summary

TowerWatch is a B2B SaaS surveillance system designed for regional and independent tower operators in Texas and Oklahoma. It simplifies SNMP-based network monitoring for non-technical staff by providing an intuitive web interface for hardware management, automated MIB retrieval, and real-time SNMP trap logging.

**Dream Score:** 57.89/100

## 2. Core Requirements

### 2.1 User Input System
- Web form for entering tower data:
  - IP addresses of network equipment
  - GPS coordinates (latitude/longitude)
  - Hardware model numbers and manufacturers
  - Tower name and region (TX/OK)
- Bulk import via CSV upload
- Input validation and duplicate detection

### 2.2 MIB File Management
- Automatic retrieval of latest MIB files from internet sources
- MIB parser to extract OIDs and trap definitions
- Local MIB database for quick lookups
- Periodic refresh to stay up-to-date
- Sources: Vendor websites, public MIB repositories

### 2.3 Hardware Database
- Comprehensive database schema:
  - Tower: name, IP, coordinates, region, status
  - Hardware: model number, manufacturer, MIB reference, IP
  - Relationships: Tower → Hardware (one-to-many)
- Search and filter capabilities
- Export functionality

### 2.4 SNMP Trap Listener
- Listen on configurable port (default: 162)
- Parse incoming SNMP v1/v2c/v3 traps
- Match traps to registered hardware via IP/OID
- Classify severity (info, warning, critical)
- Store in structured log table
- **Critical constraint:** Strictly within-network crawl, zero impact on network performance

### 2.5 Alert Dashboard
- Real-time alert feed with WebSocket updates
- Filterable by tower, severity, date range
- Alert detail view with raw SNMP data
- Acknowledge/dismiss functionality
- Export alerts to CSV/PDF

### 2.6 Interactive Map
- Texas and Oklahoma geographic map
- Tower markers with status color coding:
  - 🟢 Green = healthy
  - 🟡 Yellow = warning
  - 🔴 Red = critical
- Click markers for tower details popup
- Cluster view for dense tower areas

## 3. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Page Load Time | < 2 seconds |
| Trap Processing Latency | < 500ms |
| Concurrent Users | 100+ |
| Uptime SLA | 99.5% |
| Data Retention | 12 months of trap logs |
| Network Impact | Zero additional bandwidth |

## 4. Security Requirements

- NextAuth.js for authentication (email/password)
- Role-based access (admin, operator)
- SNMP community string encryption at rest
- HTTPS for all web traffic
- MongoDB authentication enabled
- Rate limiting on API endpoints
- Compliance: FCC regulations, TX/OK data privacy laws

## 5. Competitive Positioning

| Feature | TowerWatch | SolarWinds | Zabbix | PRTG |
|---------|-----------|------------|--------|------|
| Non-IT friendly UI | ✅ | ❌ | ❌ | ❌ |
| Tower-specific features | ✅ | ❌ | ❌ | ❌ |
| Auto MIB retrieval | ✅ | Partial | ❌ | Partial |
| Regional focus (TX/OK) | ✅ | ❌ | ❌ | ❌ |
| Pricing | $299/site/mo | $1,500+ | Free (complex) | $1,750+ |
| Setup complexity | Low | High | High | Medium |

## 6. Financial Projections

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Revenue | $65K | $258K | $861K |
| Customers | 18 sites | 72 sites | 240 sites |
| Pricing | $299/site/mo | $299/site/mo | $299/site/mo |
| CAC | $500–$1,000 | $400–$800 | $300–$600 |
| LTV | $3,000 | $3,500 | $4,000 |
| Burn Rate | $15–20K/mo | $25K/mo | $35K/mo |

## 7. Risk Register

| Risk | Severity | Mitigation |
|------|----------|------------|
| Integration complexity (diverse hardware) | High | Flexible integration protocols, vendor partnerships |
| Network stability impact | High | Strict bandwidth controls, async processing |
| Emerging competitors | Medium | Continuous differentiation on UX simplicity |
| Data privacy compliance (TX/OK) | Medium | Legal consultation, encrypted data handling |
| Unclear monetization | Medium | Customer surveys, A/B test pricing models |
