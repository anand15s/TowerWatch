# Bug Report — MVP Signup Auth Failure (2x)

**Date:** 2026-03-26
**Severity:** High
**Status:** Unresolved after 2 attempts
**Platform:** Denovo AI MVP Builder (v0-powered)
**Live URL:** https://dnv-994bfc7565d24fbb82e7e166ccd455.totalum-project.com

---

## Summary

The MVP signup/registration feature fails consistently. Two separate generation attempts were made to fix the auth flow, both failed. Credits were consumed for each attempt with no working result.

## Steps to Reproduce

1. Navigate to the live MVP at the URL above
2. Click "Sign Up" or "Register"
3. Enter name, email, and password
4. Click submit
5. **Result:** Signup fails — user is not created

## Root Cause Analysis

1. **No User model exists** — The codebase only has `Tower.js` and `Trap.js` models. No `User.js` schema was ever generated.
2. **No database connected** — The MVP has no persistent database (MongoDB/Postgres) connected, so even if a User model existed, there's nowhere to store user data.
3. **NextAuth misconfigured** — `next-auth` is listed in `package.json` but was never properly wired with credentials provider, session config, or API routes.
4. **Client-side fallback also failed** — Second attempt tried localStorage-based auth as a workaround, but that also did not render/function correctly.

## Timeline

| # | Action | Result | Credits Used |
|---|--------|--------|--------------|
| 1 | Initial MVP generation | Dashboard generated, no auth | Yes |
| 2 | Fix attempt #1: Add NextAuth + User model | Build completed but signup still broken | Yes |
| 3 | Fix attempt #2: Client-side auth fallback | Build completed but signup still broken | Yes |

## Current Codebase State

The repo at `github.com/anand15s/TowerWatch` contains:
- 31 files across app, components, API routes, models, services, tests, docs
- **Missing:** User model, auth API routes, database connection for users
- **Present but broken:** next-auth dependency in package.json (not configured)

## Files in Repository

```
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jest.config.js
├── jest.setup.js
├── scripts/seed.js
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── api/
│   │       ├── towers/route.js
│   │       ├── towers/[id]/route.js
│   │       └── traps/route.js
│   ├── components/
│   │   ├── AddTowerModal.js
│   │   ├── Sidebar.js
│   │   ├── StatsBar.js
│   │   ├── TowerList.js
│   │   ├── TowerMap.js
│   │   └── TrapLog.js
│   ├── lib/db.js
│   ├── models/
│   │   ├── Tower.js
│   │   └── Trap.js  (NO User.js!)
│   └── services/
│       ├── mibFetcher.js
│       └── snmpListener.js
├── __tests__/
│   ├── api/towers.test.js
│   ├── api/traps.test.js
│   ├── components/StatsBar.test.js
│   ├── models/Tower.test.js
│   ├── models/Trap.test.js
│   ├── services/mibFetcher.test.js
│   └── services/snmpListener.test.js
└── docs/
    ├── BUSINESS_PLAN.md
    ├── PROJECT_SPEC.md
    └── WORKFLOW.md
```

## Request

- Credit refund/review for the 2 failed auth fix attempts
- Investigation into why the MVP builder fails to generate working auth flows
- Suggested workaround or manual fix path

## Contact

- GitHub: github.com/anand15s
- Project: TowerWatch
- Chat ID: 994bfc75-65d2-4fbb-82e7-e166ccd4554d
