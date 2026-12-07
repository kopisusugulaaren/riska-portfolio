# Calc Kit — Embeddable Calculators

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio.

## Overview
Two self-contained calculators that can be pasted into page builders such as ClickFunnels, WordPress or Webflow as a single HTML block: a car transport quote calculator and a business climate rank estimator.

## Features
- Each calculator is one copy-paste block (HTML + CSS + JS)
- Scoped class names (`qc-`, `rc-`) so styles never clash with the host page
- Input validation with clear error messages
- Responsive down to small phones
- Rank estimator matches the brief's test case: 4 / 50% / 5% / 30 days → 59.918

## Files
- `index.html` — demo page showing both calculators
- `embed/quote-calculator.html` — car transport quote
- `embed/rank-calculator.html` — business climate rank estimator

## How to run
Open `index.html` in a browser (double-click works).

## Customising
To embed: open a file in `embed/`, copy everything between `<!-- EMBED START -->` and `<!-- EMBED END -->`, and paste it into the page builder's custom HTML/JS element. Quote prices are illustrative — edit the `RATES` object. Rank thresholds are in `THRESHOLDS`.

## Tech
Plain HTML, CSS and JavaScript. No frameworks, no build step, no external libraries (Google Fonts only).
