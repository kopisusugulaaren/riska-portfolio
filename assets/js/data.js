/* =========================================================
   Site settings + project list.
   Edit this file to change your links or add/update projects.
   ========================================================= */

const SITE = {
  name: "Riska Nanda Istiqomah",
  github: "kopisusugulaaren",            // GitHub username
  repo: "riska-portfolio",               // repository name on GitHub
  email: "riskanandaistiqomah@gmail.com", // work email
  upwork: "https://www.upwork.com/freelancers/~01567f3e30eb7e81d6", // Upwork profile
  linkedin: ""                           // optional (button hides while empty)
};

/*
  Fields:
  - type:   "concept" (portfolio practice project), "academic" (real university project) or "ai" (published AI content)
  - thumbs/link: AI cards only -> preview images and the TikTok video to open
  - kind:   thumbnail style -> dash | site | shop | widget | mail | mobile
  - status: "live" (demo exists) or "soon" (not built yet)
  - demo:   optional sub-folder of the live demo (e.g. "demo/" for React builds)
  - featured: shown on the home page
*/
const PROJECTS = [
  // ---------- Academic projects (real) ----------
  { slug: "community-services", type: "academic", kind: "dash", status: "private", featured: true,
    title: "Community Services Portal", cat: "Academic",
    desc: "Web information system built for my final-year thesis for a local digital creative community. Before it, registration, event sign-ups and attendance ran on WhatsApp, Google Forms and paper. The portal brings them into one place with an admin side to manage members, events and attendance records. I handled requirements interviews, system design, database design (ERD) and development.",
    stack: "Laravel · PHP · MySQL" },
  { slug: "umkm-pos", type: "academic", kind: "dash", status: "private", featured: false,
    title: "UMKM POS", cat: "Academic",
    desc: "Point-of-sale web app for small businesses. Manages products, records sales transactions and produces sales reports, with a MySQL database behind it. Built with Laravel in a local Laragon environment as a practical project for my Web Programming course.",
    stack: "Laravel · MySQL" },
  { slug: "event-semarang", type: "academic", kind: "mobile", status: "private", featured: false,
    title: "Jelajah & Event Semarang", cat: "Academic",
    desc: "Mobile app for discovering tourist spots and local events in Semarang.",
    stack: "Flutter · Dart" },

  // ---------- AI content (real, published on TikTok @risworlds) ----------
  { slug: "ai-fantasy", type: "ai", kind: "ai", status: "live", featured: true,
    title: "Royal & Fantasy AI Templates", cat: "AI Content",
    desc: "CapCut AI templates that turn a selfie into a queen, vampire or royal portrait: costume, crown, lighting and background generated with AI, then cut to music as a ready-to-use template. 24 videos published.",
    stack: "CapCut \u00b7 AI image \u00b7 AI video",
    thumbs: ["assets/img/ai/7605878732062035218.jpg", "assets/img/ai/7609425771915922695.jpg", "assets/img/ai/7606791167237180680.jpg"],
    link: "https://www.tiktok.com/@risworlds/video/7605878732062035218" },
  { slug: "ai-couple", type: "ai", kind: "ai", status: "live", featured: false,
    title: "Couple & Wedding AI Templates", cat: "AI Content",
    desc: "Couple and wedding templates for Valentine's, anniversaries and proposals: two photos in, a romantic AI photoshoot out, with matching outfits, poses and scenes. 29 videos published.",
    stack: "CapCut \u00b7 AI image \u00b7 AI video",
    thumbs: ["assets/img/ai/7605184105289960722.jpg", "assets/img/ai/7609412972791729415.jpg", "assets/img/ai/7605245441071975698.jpg"],
    link: "https://www.tiktok.com/@risworlds/video/7605184105289960722" },
  { slug: "ai-editorial", type: "ai", kind: "ai", status: "live", featured: false,
    title: "Editorial AI Photoshoots", cat: "AI Content",
    desc: "Studio-style AI portraits: fashion looks, beauty close-ups and aesthetic photoshoots, made as CapCut templates people can use with their own photo. 30 videos published.",
    stack: "CapCut \u00b7 AI image \u00b7 AI video",
    thumbs: ["assets/img/ai/7605886168181296402.jpg", "assets/img/ai/7607672925998550279.jpg", "assets/img/ai/7606757426875862280.jpg"],
    link: "https://www.tiktok.com/@risworlds/video/7605886168181296402" },
  { slug: "ai-lifestyle", type: "ai", kind: "ai", status: "live", featured: false,
    title: "Lifestyle & Cultural AI Templates", cat: "AI Content",
    desc: "Everyday and seasonal templates: pets, travel and selfie trends, plus cultural looks like Chinese New Year outfits and kimono, generated with AI and edited in CapCut. 20 videos published.",
    stack: "CapCut \u00b7 AI image \u00b7 AI video",
    thumbs: ["assets/img/ai/7605432568221240584.jpg", "assets/img/ai/7607717234777115922.jpg", "assets/img/ai/7607717735207849223.jpg"],
    link: "https://www.tiktok.com/@risworlds/video/7605432568221240584" },
  { slug: "ai-drama", type: "ai", kind: "ai", status: "live", featured: true,
    title: "AI Drama & Anime Series", cat: "AI Content",
    desc: "Illustrated and anime-style stories, including a multi-episode AI drama with consistent characters, storyboard, dialogue and scene-by-scene editing in CapCut. 5 videos published.",
    stack: "CapCut \u00b7 AI image \u00b7 AI video",
    thumbs: ["assets/img/ai/7612320533593492743.jpg", "assets/img/ai/7606761914873531655.jpg", "assets/img/ai/7606900834546355474.jpg"],
    link: "https://www.tiktok.com/@risworlds/video/7612320533593492743" },

  // ---------- Concept projects ----------
  { slug: "medora", demo: "demo/", type: "concept", kind: "dash", status: "live", featured: true,
    title: "Medora", cat: "SaaS & Dashboard",
    desc: "SaaS-style hospital dashboard with three roles: admin, doctor and front desk. Each role sees different pages and data. Includes stats, a 7-day visits chart, bed occupancy, a searchable and filterable patients table, a validated new-patient form, appointment status flow (check in \u2192 consult \u2192 complete) and billing with mark-as-paid. Built with React 19, TypeScript and Tailwind CSS, running on sample data.",
    stack: "React · TypeScript · Tailwind" },
  { slug: "slotwise", demo: "demo/", type: "concept", kind: "dash", status: "live", featured: true,
    title: "Slotwise", cat: "SaaS & Dashboard",
    desc: "Booking system for a business with nine offices. Clients pick a location first, then only see the services, staff and free time slots offered there. One admin dashboard manages every location: bookings with filters, revenue, cancellations, local services and prices, opening hours and staff assignments. Free slots are generated from opening hours minus existing bookings. React + Tailwind, data saved in the browser.",
    stack: "React · Tailwind" },
  { slug: "relay", demo: "demo/", type: "concept", kind: "dash", status: "live", featured: false,
    title: "Relay", cat: "SaaS & Dashboard",
    desc: "Clickable, phone-first demo where six roles across different agencies move one record step by step. Passcode gate, demo bar to switch roles and reset, an edit-approval flow (one role requests a change, another approves), records list with search and filters, record page with activity log, and a summary report with a map that updates as records move. React + Vite + Tailwind, no back end. Demo passcode: relay2026.",
    stack: "React · Vite · Tailwind" },
  { slug: "maison-store", demo: "demo/", type: "concept", kind: "shop", status: "live", featured: true,
    title: "Maison Store", cat: "E-commerce",
    desc: "Complete shop front end: home, product listing with filters, search and sorting, product page with colour variants, cart with free-shipping threshold, and a validated checkout. Three switchable store themes (Linen, Midnight, Sage) are driven by CSS variables. Cart and theme are saved in the browser. React + Vite + Tailwind CSS. Demo checkout uses a test card; no real payments.",
    stack: "React · Vite · Tailwind" },
  { slug: "agentry", demo: "demo/", type: "concept", kind: "dash", status: "live", featured: true,
    title: "Agentry", cat: "SaaS & Dashboard",
    desc: "Front end for an agentic AI product: chat with an agent, watch it run tool steps one by one while the answer streams in, switch between three agents with different tools, review past runs with status filters, and change settings (model, creativity slider, token limit, approval switch). Built with React, TypeScript and Tailwind CSS. Responses are scripted so the demo runs without an API key.",
    stack: "React · TypeScript · Tailwind" },
  { slug: "careline", type: "concept", kind: "site", status: "live", featured: false,
    title: "CareLine", cat: "Websites",
    desc: "Multi-page website for a telehealth brand: home page with services, how it works and FAQ; a four-step patient intake form with progress bar, step-by-step validation and a review screen; and a contact form with clear, accessible error messages. Shared header, footer and stylesheet across pages, mobile menu, responsive down to small phones. Plain HTML, CSS and JavaScript.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "aurelle", type: "concept", kind: "site", status: "live", featured: false,
    title: "Aurelle", cat: "Websites",
    desc: "Luxury landing page for a jewellery brand. CSS-drawn rings and gold gradients in the hero, GSAP + ScrollTrigger animations (staggered text, parallax, fade-in sections), collections, brand story, craft steps and a validated fitting-request form. Animations switch off for visitors who prefer reduced motion, and the page still works if GSAP fails to load.",
    stack: "HTML · CSS · GSAP" },
  { slug: "brightway", type: "concept", kind: "site", status: "live", featured: false,
    title: "Brightway", cat: "Websites",
    desc: "Redesign of an outdated small-business website, with the old version kept for side-by-side comparison. The new site has a clear hierarchy, a sticky header with phone number, strong calls to action and a live price estimator: type of clean, rooms, frequency discounts and extras update the price instantly. Fully responsive. Plain HTML, CSS and JavaScript.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "keys-and-notes", demo: "preview/", type: "concept", kind: "site", status: "live", featured: false,
    title: "Keys & Notes", cat: "WordPress",
    desc: "Custom WordPress theme that refreshes a piano teacher's old page-builder site, with the before version kept for comparison. Front page with hero, lesson plans, teacher bio, FAQ and booking call to action. Hero text and booking link are editable in the Customizer, the menu has a sensible fallback, and all output is escaped and translation-ready. Mobile friendly.",
    stack: "WordPress · PHP" },
  { slug: "calc-kit", type: "concept", kind: "widget", status: "live", featured: true,
    title: "Calc Kit", cat: "Widgets & Tools",
    desc: "Two self-contained calculators that paste into ClickFunnels, WordPress or Webflow as one HTML block: a car transport quote calculator and a business-climate rank estimator. Scoped class names so styles never clash with the host page, input validation with clear errors, and responsive down to small phones. The rank formula matches the brief's test case exactly (59.918).",
    stack: "JavaScript" }
];
