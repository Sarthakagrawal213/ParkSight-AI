# ParkSight AI — Frontend (React JSX)

AI-powered parking enforcement intelligence platform for Bengaluru Traffic Police.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm run preview
```

## Pages

| Route | Module |
|-------|--------|
| `/` | Enforcement Planner (Hero + Module 3) |
| `/risk-map` | Module 1: Dynamic Parking Risk Map |
| `/forecast` | Module 2: Hotspot Forecasting |
| `/insights` | Module 4: Insights Dashboard |

## API

All data comes from the live ML backend at https://parksightai.onrender.com

- `POST /risk-score` — calculates risk score for a junction
- `GET /forecast` — predicts tomorrow's hotspots
- `GET /deployment` — generates patrol deployment plan

See `src/lib/api.js` to change the base URL.

## Stack

- React 18 + Vite
- Wouter (routing)
- Recharts (charts)
- TanStack Query
- Tailwind CSS v4
- Lucide React (icons)
