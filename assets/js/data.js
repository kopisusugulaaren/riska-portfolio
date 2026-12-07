/* =========================================================
   Site settings + project list.
   Edit this file to change your links or add/update projects.
   ========================================================= */

const SITE = {
  name: "Riska Nanda Istiqomah",
  github: "kopisusugulaaren",            // GitHub username
  repo: "riska-portfolio",               // repository name on GitHub
  email: "YOUR-EMAIL@gmail.com",         // TODO: replace with your work email
  upwork: "",                            // TODO: paste your Upwork profile URL (button hides while empty)
  linkedin: ""                           // optional (button hides while empty)
};

/*
  Fields:
  - type:   "concept" (portfolio practice project) or "academic" (real university project)
  - kind:   thumbnail style -> dash | site | shop | widget | mail | mobile
  - status: "live" (demo folder exists) or "soon" (not built yet)
  - featured: shown on the home page
*/
const PROJECTS = [
  // ---------- Academic projects (real) ----------
  { slug: "community-services", type: "academic", kind: "dash", status: "private", featured: true,
    title: "Community Services Portal", cat: "Academic",
    desc: "Final-year thesis: a web system that moves a digital creative community's registration, event sign-up and attendance off WhatsApp, Google Forms and paper.",
    stack: "Laravel · PHP · MySQL" },
  { slug: "umkm-pos", type: "academic", kind: "dash", status: "private", featured: false,
    title: "UMKM POS", cat: "Academic",
    desc: "Point-of-sale web app for small businesses: products, transactions and sales reports.",
    stack: "Laravel · MySQL" },
  { slug: "event-semarang", type: "academic", kind: "mobile", status: "private", featured: false,
    title: "Jelajah & Event Semarang", cat: "Academic",
    desc: "Mobile app for discovering tourist spots and local events in Semarang.",
    stack: "Flutter · Dart" },

  // ---------- Concept projects ----------
  { slug: "medora", type: "concept", kind: "dash", status: "soon", featured: true,
    title: "Medora", cat: "SaaS & Dashboard",
    desc: "Hospital management dashboard with roles for admin, doctors and front desk.",
    stack: "React · TypeScript · Tailwind" },
  { slug: "slotwise", type: "concept", kind: "dash", status: "soon", featured: true,
    title: "Slotwise", cat: "SaaS & Dashboard",
    desc: "Multi-location booking: pick a branch, service, staff member and time slot.",
    stack: "React · Tailwind" },
  { slug: "relay", type: "concept", kind: "dash", status: "soon", featured: false,
    title: "Relay", cat: "SaaS & Dashboard",
    desc: "Clickable multi-agency workflow demo with a role switcher and activity log.",
    stack: "React · Vite" },
  { slug: "maison-store", type: "concept", kind: "shop", status: "soon", featured: true,
    title: "Maison Store", cat: "E-commerce",
    desc: "Storefront with product listing, cart, checkout and theme switching.",
    stack: "Next.js · Tailwind" },
  { slug: "agentry", type: "concept", kind: "dash", status: "soon", featured: false,
    title: "Agentry", cat: "SaaS & Dashboard",
    desc: "Console UI for an agentic AI product: chats, task runs and settings.",
    stack: "React · TypeScript" },
  { slug: "fresh-fold", type: "concept", kind: "dash", status: "soon", featured: false,
    title: "Fresh Fold", cat: "SaaS & Dashboard",
    desc: "Laundry delivery CMS with orders, referral codes and reminder schedules.",
    stack: "Laravel · Blade" },
  { slug: "linguaport", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Linguaport", cat: "Websites",
    desc: "B2B marketing site with page content kept in editable JSON files.",
    stack: "HTML · CSS · JavaScript · JSON" },
  { slug: "careline", type: "concept", kind: "site", status: "soon", featured: false,
    title: "CareLine", cat: "Websites",
    desc: "Multi-page telehealth website with intake and contact forms.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "aurelle", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Aurelle", cat: "Websites",
    desc: "Jewellery brand landing page with scroll-driven animation.",
    stack: "HTML · CSS · GSAP" },
  { slug: "voltcraft", type: "concept", kind: "shop", status: "soon", featured: false,
    title: "Voltcraft", cat: "E-commerce",
    desc: "Dark, metallic tech-shop template with reusable product cards.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "brightway", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Brightway", cat: "Websites",
    desc: "Business website redesign for a cleaning company, before and after.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "kindred-circle", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Kindred Circle", cat: "Websites",
    desc: "Women's community site with membership, events and member profiles.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "pixelmatch", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Pixelmatch", cat: "Websites",
    desc: "Figma-to-HTML landing page built to match the design pixel for pixel.",
    stack: "HTML · CSS · Figma" },
  { slug: "keys-and-notes", type: "concept", kind: "site", status: "soon", featured: false,
    title: "Keys & Notes", cat: "WordPress",
    desc: "Custom WordPress theme for a piano lessons studio, with a before-and-after refresh.",
    stack: "WordPress · PHP" },
  { slug: "scaffoldpro-portal", type: "concept", kind: "dash", status: "soon", featured: false,
    title: "ScaffoldPro Portal", cat: "WordPress",
    desc: "Client portal with a scaffold catalogue, price calculator and login.",
    stack: "PHP · JavaScript" },
  { slug: "stormwise", type: "concept", kind: "widget", status: "live", featured: true,
    title: "Stormwise", cat: "Widgets & Tools",
    desc: "Extreme-weather safety quiz with three scenarios, instant feedback and a final score.",
    stack: "JavaScript · JSON" },
  { slug: "calc-kit", type: "concept", kind: "widget", status: "live", featured: false,
    title: "Calc Kit", cat: "Widgets & Tools",
    desc: "Two embeddable calculators: a car transport quote and a business-climate rank estimator.",
    stack: "JavaScript" },
  { slug: "themeswitch", type: "concept", kind: "widget", status: "live", featured: false,
    title: "Themeswitch", cat: "Widgets & Tools",
    desc: "Light / Dark / System toggle that remembers the choice and keeps every toggle in sync.",
    stack: "JavaScript · CSS" },
  { slug: "cardly", type: "concept", kind: "widget", status: "live", featured: false,
    title: "Cardly", cat: "Widgets & Tools",
    desc: "Digital business card with social links and a Save Contact (vCard) button.",
    stack: "HTML · CSS · JavaScript" },
  { slug: "mailcraft", type: "concept", kind: "mail", status: "live", featured: true,
    title: "Mailcraft", cat: "Widgets & Tools",
    desc: "Responsive HTML email template that renders in Gmail and Outlook.",
    stack: "HTML email · Inline CSS" }
];
