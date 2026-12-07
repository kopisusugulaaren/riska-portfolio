/* Stormwise — extreme weather safety quiz.
   All text, answers and links live in content.json so they can be edited without touching code. */

const app = document.getElementById("app");
const LETTERS = ["A", "B", "C", "D", "E"];
const BEST_KEY = "stormwise-best";

const ICONS = {
  flooding: '<path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M2 13c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M12 3v5"/><path d="m9 6 3 3 3-3"/>',
  heatwave: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  thunderstorms: '<path d="M17.5 17H7a5 5 0 1 1 1.6-9.7A6 6 0 0 1 20 10a3.5 3.5 0 0 1-2.5 7z"/><path d="m13 13-2 4h3l-2 4"/>'
};

let content = null;
let state = { scenario: null, index: 0, answers: [] };

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function icon(id) {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id] || ICONS.thunderstorms}</svg>`;
}

function getBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch (e) { return {}; }
}
function saveBest(id, score) {
  const best = getBest();
  if (!(id in best) || score > best[id]) {
    best[id] = score;
    try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch (e) { /* ignore */ }
  }
}

function focusHeading() {
  const h = app.querySelector("h1, h2");
  if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Screens ---------- */

function showHome() {
  const best = getBest();
  app.innerHTML = `
    <h1>${esc(content.title)}</h1>
    <p class="lead">${esc(content.subtitle)}</p>
    <div class="scenarios">
      ${content.scenarios.map((s) => `
        <button type="button" class="scenario" data-id="${esc(s.id)}">
          <span class="icon">${icon(s.id)}</span>
          <strong>${esc(s.name)}</strong>
          <span>${esc(s.intro)}</span>
          ${s.id in best ? `<span class="best">Best score: ${best[s.id]} / ${s.questions.length}</span>` : ""}
        </button>`).join("")}
    </div>`;
  app.querySelectorAll(".scenario").forEach((btn) => btn.addEventListener("click", () => startScenario(btn.dataset.id)));
}

function startScenario(id) {
  state = { scenario: content.scenarios.find((s) => s.id === id), index: 0, answers: [] };
  showQuestion();
  focusHeading();
}

function showQuestion() {
  const s = state.scenario;
  const q = s.questions[state.index];
  const total = s.questions.length;
  app.innerHTML = `
    <div class="meta"><span>${esc(s.name)}</span><span>Question ${state.index + 1} of ${total}</span></div>
    <div class="progress" aria-hidden="true">${s.questions.map((_, i) => `<i class="${i < state.index ? "done" : ""}"></i>`).join("")}</div>
    ${state.index === 0 ? `<p class="intro">${esc(s.intro)}</p>` : ""}
    <h2>${esc(q.prompt)}</h2>
    <ul class="options">
      ${q.options.map((opt, i) => `
        <li><button type="button" class="option" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span>${esc(opt)}</span></button></li>`).join("")}
    </ul>
    <div id="feedback"></div>`;
  app.querySelectorAll(".option").forEach((btn) => btn.addEventListener("click", () => answer(Number(btn.dataset.i))));
}

function answer(choice) {
  const q = state.scenario.questions[state.index];
  const correct = choice === q.answer;
  state.answers.push({ choice, correct });

  app.querySelectorAll(".option").forEach((btn) => {
    const i = Number(btn.dataset.i);
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    else if (i === choice) btn.classList.add("wrong");
  });

  const isLast = state.index === state.scenario.questions.length - 1;
  const box = document.getElementById("feedback");
  box.innerHTML = `
    <div class="feedback ${correct ? "" : "is-wrong"}">
      <strong>${correct ? "Correct!" : `Not quite — the answer is ${LETTERS[q.answer]}.`}</strong>
      <p>${esc(q.explanation)}</p>
      <a href="${esc(q.source.url)}" target="_blank" rel="noopener">Learn more: ${esc(q.source.label)} ↗</a>
    </div>
    <div class="actions">
      <button type="button" class="btn btn-primary" id="next">${isLast ? "See my score" : "Next question"}</button>
    </div>`;
  const next = document.getElementById("next");
  next.addEventListener("click", () => {
    if (isLast) { showResult(); } else { state.index += 1; showQuestion(); }
    focusHeading();
  });
  next.focus();
}

function showResult() {
  const s = state.scenario;
  const score = state.answers.filter((a) => a.correct).length;
  const total = s.questions.length;
  saveBest(s.id, score);

  const message = score === total
    ? "Excellent — you know how to stay safe."
    : score >= total / 2
      ? "Good work. Review the answers below to fill the gaps."
      : "Worth another try. These tips could make a real difference.";

  app.innerHTML = `
    <div class="meta"><span>${esc(s.name)}</span><span>Finished</span></div>
    <h2>Your score</h2>
    <p class="score">${score}/${total}</p>
    <p class="lead" style="margin-bottom:0">${message}</p>
    <ul class="summary">
      ${s.questions.map((q, i) => {
        const a = state.answers[i];
        return `<li>
          <span class="mark ${a.correct ? "ok" : "no"}" aria-label="${a.correct ? "Correct" : "Incorrect"}">${a.correct ? "✓" : "✗"}</span>
          <span><strong>${esc(q.prompt)}</strong><br><span style="color:var(--muted)">Answer: ${esc(q.options[q.answer])}</span></span>
        </li>`;
      }).join("")}
    </ul>
    <div class="actions">
      <button type="button" class="btn btn-primary" id="restart">Try again</button>
      <button type="button" class="btn" id="home">Choose another scenario</button>
    </div>`;
  document.getElementById("restart").addEventListener("click", () => startScenario(s.id));
  document.getElementById("home").addEventListener("click", () => { showHome(); focusHeading(); });
}

/* ---------- Start ---------- */
fetch("content.json")
  .then((res) => {
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  })
  .then((data) => { content = data; showHome(); })
  .catch(() => {
    app.innerHTML = `<div class="error"><strong>Could not load content.json.</strong>
      <p>Browsers block loading files when a page is opened by double-click. Open this folder with a local server
      (for example the “Live Server” extension in VS Code) or view the online demo.</p></div>`;
  });
