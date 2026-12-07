# Agentry — Agentic AI SaaS Console

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio. All companies, people and data are fictional.

## Overview
The front end of an agentic AI product: chat with an agent, watch it run tool steps, review past runs and change settings. Responses are scripted so it works without an API key.

## Features
- Agent chat with step-by-step tool calls and a streaming answer
- Three agents with different tools
- Runs table with status filter
- Settings form (model, creativity slider, token limit, approval switch)

## Files
- `src/App.tsx` — chat, runs and settings views
- `src/agent.ts` — simulated agent (replace with real API calls)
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
