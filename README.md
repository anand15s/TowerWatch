# 🗼 TowerWatch

**Simplifying network surveillance for tower operators**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-MVP%20Development-orange.svg)]()

---

## Overview

TowerWatch is a user-friendly web-based SNMP surveillance system designed specifically for **regional and independent tower operators** in **Texas and Oklahoma**. Unlike complex enterprise solutions (SolarWinds, Zabbix, PRTG), TowerWatch is built for **non-IT tower staff** who need to monitor their hardware without deep technical knowledge.

## Problem

Regional and independent tower operators struggle with managing and monitoring their equipment efficiently. Current surveillance solutions are:
- Complex and tailored for IT professionals
- Inaccessible for non-technical staff
- Overkill for regional operators with 50–200 sites
- Expensive with enterprise-grade pricing

## Solution

TowerWatch provides:
- **Simple Web Interface** — Input IPs, coordinates, and hardware model numbers
- **Automatic MIB Retrieval** — Fetches latest MIB files for keyed-in hardware
- **Hardware Database** — Comprehensive DB of name, IP, model numbers, and related MIBs
- **SNMP Trap Logging** — Listens for SNMP traps/notifications, logs them in real-time
- **Interactive Map** — Texas & Oklahoma map showing tower locations and status
- **Zero Network Impact** — Strictly within-network crawl with no hiccups

## Architecture

```
┌─────────────────────────────────────────────┐
│                 Frontend                      │
│  Next.js + React + Tailwind CSS              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │ Dashboard │ │   Map    │ │  Alerts  │     │
│  └──────────┘ └──────────┘ └──────────┘     │
├─────────────────────────────────────────────┤
│                 Backend                       │
│  Node.js + Next.js API Routes                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │Tower CRUD│ │MIB Fetch │ │SNMP Trap │     │
│  │  API     │ │ Service  │ │ Listener │     │
│  └──────────┘ └──────────┘ └──────────┘     │
├─────────────────────────────────────────────┤
│                 Database                      │
│  MongoDB                                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │  Towers  │ │ Hardware │ │  Alerts  │     │
│  └──────────┘ └──────────┘ └──────────┘     │
└─────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | Node.js, Next.js API Routes |
| Database | MongoDB |
| SNMP | net-snmp library |
| Maps | Google Maps API / Leaflet |
| Auth | NextAuth.js |
| Hosting | Vercel (frontend) + cloud VM (SNMP listener) |

## Data Models

```javascript
// Tower
{
  id: ObjectId,
  name: String,
  coordinates: { lat: Number, lng: Number },
  ipAddress: String,
  region: String, // 'TX' or 'OK'
  hardware: [HardwareRef],
  status: String, // 'active', 'warning', 'critical'
  createdAt: Date
}

// Hardware
{
  id: ObjectId,
  towerId: ObjectId,
  modelNumber: String,
  manufacturer: String,
  mibFile: String, // reference to MIB
  ipAddress: String
}

// Alert (SNMP Trap Log)
{
  id: ObjectId,
  towerId: ObjectId,
  hardwareId: ObjectId,
  timestamp: Date,
  trapOID: String,
  severity: String, // 'info', 'warning', 'critical'
  message: String,
  rawData: Object
}

// User
{
  id: ObjectId,
  email: String,
  password: String (hashed),
  role: String, // 'admin', 'operator'
  createdAt: Date
}
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/towers` | Add a new tower |
| GET | `/api/towers` | List all towers |
| PUT | `/api/towers/:id` | Update tower details |
| DELETE | `/api/towers/:id` | Remove a tower |
| POST | `/api/hardware` | Add hardware to a tower |
| GET | `/api/mibs/:modelNumber` | Retrieve MIB file for hardware |
| GET | `/api/alerts` | Fetch SNMP trap logs |
| GET | `/api/alerts/:towerId` | Alerts for a specific tower |
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/anand15s/TowerWatch.git
cd TowerWatch

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your MongoDB URI, Map API key, etc.

# Run development server
npm run dev
```

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/towerwatch
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
GOOGLE_MAPS_API_KEY=your-api-key
SNMP_COMMUNITY_STRING=public
SNMP_TRAP_PORT=162
```

## Market Context

- **TAM:** $8.7B (Global Network Monitoring Software)
- **SAM:** $2.18B (SNMP Monitoring Tools)
- **Target:** Regional tower operators in TX & OK (50–200 sites each)
- **Pricing:** $299/site/month SaaS license
- **Competitors:** SolarWinds, PRTG, Nagios, Zabbix
- **Differentiator:** Simplicity for non-IT staff

## License

MIT

---

*Built with ❤️ for tower operators who keep networks running.*