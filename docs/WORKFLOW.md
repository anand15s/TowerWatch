# TowerWatch — Development Workflow

## Phase 1: Foundation (Month 1)

### Week 1–2: Project Setup
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS with brand colors (#1a2332, #162029, #00bcd4, #0f172a)
- [ ] Set up MongoDB connection and schemas
- [ ] Configure NextAuth.js for authentication
- [ ] Set up ESLint, Prettier, and Husky pre-commit hooks
- [ ] Create CI/CD pipeline (GitHub Actions)

### Week 3–4: Core Data Layer
- [ ] Implement Tower CRUD API endpoints
- [ ] Implement Hardware CRUD API endpoints
- [ ] Create MongoDB indexes for performance
- [ ] Build data validation middleware
- [ ] Write API tests (Jest)
- [ ] Set up seed data for development

## Phase 2: Core Features (Month 2)

### Week 5–6: SNMP Integration
- [ ] Integrate `net-snmp` library
- [ ] Build MIB file retrieval service
- [ ] Implement MIB parser and database storage
- [ ] Create SNMP trap listener daemon
- [ ] Build alert logging pipeline
- [ ] Test with simulated SNMP traps

### Week 7–8: User Interface
- [ ] Build Dashboard page (`/dashboard`)
  - Tower status overview cards
  - Recent alerts feed
  - Quick stats (total towers, active alerts, uptime)
- [ ] Build Input page (`/input`)
  - Tower data entry form (IP, coordinates, name)
  - Hardware addition form (model number, manufacturer)
  - Bulk import via CSV
- [ ] Build Alerts page (`/alerts`)
  - Filterable alert log table
  - Severity-based color coding
  - Export to CSV

## Phase 3: Map & Polish (Month 3)

### Week 9–10: Interactive Map
- [ ] Integrate Google Maps / Leaflet
- [ ] Plot tower locations on TX/OK map
- [ ] Color-coded status indicators (green/yellow/red)
- [ ] Click-to-inspect tower details popup
- [ ] Real-time status updates via WebSocket

### Week 11–12: Beta & Launch
- [ ] End-to-end testing with real tower data
- [ ] Performance optimization
- [ ] Security audit (SNMP community strings, auth flows)
- [ ] User documentation and onboarding flow
- [ ] Deploy to production
- [ ] Onboard first 10 beta users in Texas

## Phase 4: Growth (Month 4–6)

### Post-Launch
- [ ] Collect user feedback and iterate
- [ ] Add email/SMS alert notifications
- [ ] Build admin panel for multi-tenant management
- [ ] Implement FCC/OSHA compliance reporting (premium)
- [ ] Expand to Oklahoma market
- [ ] Begin paid marketing campaigns

## Development Standards

### Git Workflow
- `main` — Production-ready code
- `develop` — Integration branch
- `feature/*` — Feature branches
- `fix/*` — Bug fix branches
- All PRs require 1 review before merge

### Commit Convention
```
feat: add tower input form
fix: resolve SNMP trap parsing error
docs: update API documentation
test: add unit tests for MIB retrieval
chore: update dependencies
```

### Code Quality
- TypeScript strict mode
- 80%+ test coverage target
- ESLint + Prettier enforced
- No direct commits to `main`

## Key Milestones

| Milestone | Target Date | Success Criteria |
|-----------|-------------|------------------|
| MVP Alpha | Month 2 | Core CRUD + SNMP listening works |
| MVP Beta | Month 3 | Full UI + Map + 10 beta users |
| Public Launch | Month 4 | 50 users, stable system |
| Revenue Start | Month 6 | 20 paid subscriptions |
| Seed Round | Month 11 | 1,000 users, $1.5M raise |
