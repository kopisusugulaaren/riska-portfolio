# Medora — Hospital Management Dashboard

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
A SaaS-style hospital dashboard with role-based views for an admin, a doctor and the front desk. Runs on sample data.

## Features
- Role switcher: each role sees different pages and data
- Dashboard with stats, 7-day visits chart and bed occupancy
- Patients table with search, filters and a validated *new patient* form
- Appointment status flow (check in → consult → complete) and billing with *mark paid*

## Files
- `src/App.tsx` — layout, roles and navigation
- `src/pages.tsx` — Dashboard, Patients, Appointments, Billing
- `src/components/ui.tsx` — Badge, Card, Stat, Modal
- `src/data.ts` — sample data and types
- `demo/` — prebuilt version

## How to run
```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build in dist/
```

A prebuilt copy is in `demo/` so the project also runs on GitHub Pages without a build step. After changing the source, run `npm run build` and copy the contents of `dist/` into `demo/` to update it.

## Tech
React 19, TypeScript, Tailwind CSS 4, Vite
