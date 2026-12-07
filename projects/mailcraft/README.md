# Mailcraft — Responsive HTML Email Template

> Concept project by Riska Nanda Istiqomah — part of my front-end portfolio.

## Overview
A professional HTML email for a cleaning company's "request received" message, built with tables and inline CSS so it renders in Gmail, Apple Mail and Outlook. Includes a preview page with desktop and mobile views.

## Features
- Table-based layout, all styles inlined
- Bulletproof call-to-action button with Outlook (VML) fallback
- Clickable phone and live chat links
- Four-step process that stacks to one column on mobile
- Hidden preheader text for the inbox preview
- `{{first_name}}` merge tag for personalisation

## Files
- `email.html` — the email itself (this is the file you send)
- `index.html` — preview page with desktop / mobile switch

## How to run
Open `index.html` in a browser (double-click works).

## Customising
Replace the example links (`example.com`), phone number and brand name. Paste the contents of `email.html` into your email tool's HTML editor. Test with a real send to Gmail and Outlook before using it. The company is fictional.

## Tech
Plain HTML, CSS and JavaScript. No frameworks, no build step, no external libraries (Google Fonts only).
