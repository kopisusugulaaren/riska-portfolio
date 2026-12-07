# Slotwise — Multi-location Booking System

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
An appointment system for a business with nine offices. Clients choose a location first and only see the services, staff and times available there. One admin dashboard manages every location.

## Features
- Client flow: location → service → tutor & time → details → confirmation
- Free slots generated from each location's hours, minus existing bookings
- Admin: all bookings with location filter, revenue and cancel
- Admin: add locations, turn services on per location, set local prices and opening hours
- Admin: assign staff to locations
- One central store (React `useReducer`) saved in the browser

## Files
- `src/Booking.jsx` — client portal
- `src/Admin.jsx` — admin dashboard
- `src/store.js` — state, pricing and slot logic
- `src/data.js` — sample locations, services and staff
- `demo/` — prebuilt version

## How to run
```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build in dist/
```

A prebuilt copy is in `demo/` so the project also runs on GitHub Pages without a build step. After changing the source, run `npm run build` and copy the contents of `dist/` into `demo/` to update it.

## Tech
React 19, Tailwind CSS 4, Vite
