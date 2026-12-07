# Stormwise — Extreme Weather Safety Quiz

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio.

## Overview
A small educational quiz web app about extreme weather safety. Users pick one of three scenarios (flooding, heatwave, severe thunderstorms), answer three multiple-choice questions, get feedback with a link to official guidance after each answer, and finish with a score and summary.

## Features
- Three scenarios × three questions, all loaded from `content.json`
- Instant feedback with explanation and source link
- Final score, answer summary, restart or choose another scenario
- Best score per scenario saved in the browser
- Works on mobile and desktop, keyboard friendly

## Files
- `index.html` — page shell
- `style.css` — styles
- `script.js` — quiz logic
- `content.json` — all questions, answers, explanations and links (edit this file to change content)

## How to run
The quiz loads `content.json` with `fetch`, so it must be served over HTTP. Open the folder in VS Code and use the **Live Server** extension (right-click `index.html` → *Open with Live Server*), or run `npx serve .` in this folder.

## Customising
Edit `content.json`. `answer` is the index of the correct option, starting at 0.

## Tech
Plain HTML, CSS and JavaScript. No frameworks, no build step, no external libraries (Google Fonts only).
