# Relay — Multi-agency Workflow Demo

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
A clickable, phone-first demo of a platform where six roles across different agencies move one record step by step. Runs on sample data with no back end.

## Features
- Passcode gate (demo passcode: `relay2026`)
- Demo bar to switch roles and reset the demo
- End-to-end flow: each role's action sends the record to the next role
- Edit-approval flow: one role requests a cost change, the District Engineer approves or rejects
- Records list with search, stage filter and *my queue*
- Record page with progress tracker and activity log (who did what, when)
- Summary report with stage counts and a map whose markers update as records move

## Files
- `src/App.jsx` — screens, reducer and demo bar
- `src/workflow.js` — roles, stages and sample records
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
