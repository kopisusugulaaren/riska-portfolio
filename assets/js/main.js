/* Renders project cards on the home and projects pages. Data comes from data.js */

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* Small CSS-drawn preview for each kind of project */
function mockup(kind) {
  const bar = '<div class="mock-bar"><i></i><i></i><i></i></div>';
  const bodies = {
    dash: `
      <div class="col" style="width:22%"><span class="b acc" style="height:7px"></span><span class="b" style="height:7px"></span><span class="b" style="height:7px"></span><span class="b" style="height:7px;width:70%"></span></div>
      <div class="col" style="flex:1">
        <div class="row"><div class="box" style="flex:1;height:28px"></div><div class="box" style="flex:1;height:28px"></div><div class="box" style="flex:1;height:28px"></div></div>
        <div class="box row" style="flex:1;padding:8px;align-items:flex-end">
          <span class="b" style="flex:1;height:35%"></span><span class="b" style="flex:1;height:60%"></span><span class="b" style="flex:1;height:45%"></span>
          <span class="b acc" style="flex:1;height:80%"></span><span class="b" style="flex:1;height:55%"></span><span class="b" style="flex:1;height:70%"></span>
        </div>
      </div>`,
    site: `
      <div class="col" style="flex:1;gap:10px">
        <div class="row" style="justify-content:space-between"><span class="b ink" style="width:34px;height:8px"></span><span class="row"><span class="b" style="width:18px;height:5px"></span><span class="b" style="width:18px;height:5px"></span><span class="b" style="width:18px;height:5px"></span></span></div>
        <div class="row" style="flex:1;gap:12px;align-items:center">
          <div class="col" style="flex:1;gap:6px"><span class="b ink" style="height:11px;width:92%"></span><span class="b ink" style="height:11px;width:66%"></span><span class="b" style="height:5px;width:80%"></span><span class="b acc" style="height:14px;width:52px;border-radius:7px"></span></div>
          <div class="tone" style="flex:1;height:80%"></div>
        </div>
      </div>`,
    shop: `
      <div style="flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
        ${'<div class="col" style="gap:4px"><div class="tone" style="flex:1"></div><span class="b" style="height:5px;width:70%"></span><span class="b acc" style="height:5px;width:35%"></span></div>'.repeat(6)}
      </div>`,
    widget: `
      <div class="row" style="flex:1;align-items:center;justify-content:center">
        <div class="col box" style="width:62%;padding:10px;background:var(--card)">
          <span class="b ink" style="height:7px;width:55%"></span>
          <span class="box" style="height:14px;background:var(--bg)"></span>
          <span class="box" style="height:14px;background:var(--bg)"></span>
          <span class="b acc" style="height:16px;border-radius:8px"></span>
        </div>
      </div>`,
    mail: `
      <div class="row" style="flex:1;justify-content:center">
        <div class="col" style="width:54%;gap:6px">
          <span class="b acc" style="height:14px"></span><span class="tone" style="flex:1"></span>
          <span class="b" style="height:5px;width:90%"></span><span class="b" style="height:5px;width:75%"></span>
          <span class="b ink" style="height:12px;width:46%;align-self:center;border-radius:6px"></span>
        </div>
      </div>`
  };

  if (kind === "mobile") {
    return `<div class="phone" aria-hidden="true">
      
      <span style="height:8px;width:60%;border-radius:3px;background:var(--ink);opacity:.72"></span>
      <span style="height:52px;border-radius:8px;background:var(--tone-site)"></span>
      <span style="height:6px;width:80%;border-radius:3px;background:var(--line)"></span>
      <span style="height:40px;border-radius:8px;background:var(--tone-site)"></span>
      <span style="height:6px;width:70%;border-radius:3px;background:var(--line)"></span>
      <span style="margin-top:auto;height:16px;border-radius:8px;background:var(--accent)"></span>
    </div>`;
  }
  return `<div class="mock" aria-hidden="true">${bar}<div class="mock-body">${bodies[kind] || bodies.site}</div></div>`;
}

function projectLinks(p) {
  if (p.type === "ai") {
    return `<a class="demo" href="${p.link}" target="_blank" rel="noopener">Watch on TikTok ↗</a>
          <a href="https://www.tiktok.com/@risworlds" target="_blank" rel="noopener">All videos ↗</a>`;
  }
  if (p.type === "academic") {
    return '<span class="soon">University project · code available on request</span>';
  }
  if (p.status !== "live") {
    return '<span class="soon">In progress</span>';
  }
  const demo = `projects/${p.slug}/${p.demo || ""}`;
  const repo = `https://github.com/${SITE.github}/${SITE.repo}/tree/main/projects/${p.slug}`;
  return `<a class="demo" href="${demo}" target="_blank" rel="noopener">Live demo ↗</a>
          <a href="${repo}" target="_blank" rel="noopener">GitHub ↗</a>`;
}

function cardHtml(p, index) {
  const num = String(index + 1).padStart(2, "0");
  const badge = p.type === "concept"
    ? '<span class="badge">Concept</span>'
    : '<span class="badge real">Real project</span>';
  const thumb = p.type === "ai"
    ? `<a class="thumb ai-thumb" href="${p.link}" target="_blank" rel="noopener" aria-label="Watch ${escapeHtml(p.title)} on TikTok">${p.thumbs.map((src) => `<img src="${src}" alt="" loading="lazy">`).join("")}</a>`
    : `<div class="thumb" data-kind="${p.kind}">${mockup(p.kind)}</div>`;
  return `
    <article class="card">
      ${thumb}
      <div class="card-meta"><span>${num} — ${escapeHtml(p.cat)}</span>${badge}</div>
      <h3>${escapeHtml(p.title)}</h3>
      <p class="desc">${escapeHtml(p.desc)}</p>
      <p class="stack">${escapeHtml(p.stack)}</p>
      <div class="card-links">${projectLinks(p)}</div>
    </article>`;
}

/* Fill contact links from SITE settings; hide buttons that have no URL yet */
function fillContactLinks() {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    let url = "";
    if (key === "email" && SITE.email) url = "mailto:" + SITE.email;
    if (key === "github" && SITE.github) url = "https://github.com/" + SITE.github;
    if (key === "upwork") url = SITE.upwork;
    if (key === "linkedin") url = SITE.linkedin;
    if (!url) { el.hidden = true; return; }
    el.href = url;
    if (key === "email") el.textContent = SITE.email;
  });
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
}

/* Home page: featured projects */
function renderFeatured() {
  const target = document.getElementById("featured-grid");
  if (!target) return;
  const list = PROJECTS.filter((p) => p.featured);
  target.innerHTML = list.map((p) => cardHtml(p, PROJECTS.indexOf(p))).join("");
}

/* Projects page: filter buttons + grid */
function renderProjectsPage() {
  const grid = document.getElementById("projects-grid");
  const filterBox = document.getElementById("filters");
  const countEl = document.getElementById("project-count");
  if (!grid || !filterBox) return;

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.cat))];
  const params = new URLSearchParams(location.search);
  let active = categories.includes(params.get("cat")) ? params.get("cat") : "All";

  function draw() {
    const list = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === active);
    grid.innerHTML = list.map((p) => cardHtml(p, PROJECTS.indexOf(p))).join("");
    countEl.textContent = list.length;
    filterBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === active)));
  }

  filterBox.innerHTML = categories.map((cat) => {
    const n = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === cat).length;
    return `<button type="button" data-cat="${escapeHtml(cat)}" aria-pressed="false">${escapeHtml(cat)}<span>${n}</span></button>`;
  }).join("");

  filterBox.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    active = btn.dataset.cat;
    const url = new URL(location.href);
    if (active === "All") url.searchParams.delete("cat"); else url.searchParams.set("cat", active);
    history.replaceState(null, "", url);
    draw();
  });

  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  fillContactLinks();
  renderFeatured();
  renderProjectsPage();
});
