/*!
 * Themeswitch — Light / Dark / System theme toggle
 * - "System" follows the device setting and updates live when it changes
 * - The choice is remembered (localStorage) and synced across tabs
 * - Any number of toggles on one page stay in sync
 * - Two styles: segmented control or compact icon menu
 *
 * Usage:
 *   <div data-themeswitch="segmented"></div>
 *   <div data-themeswitch="menu"></div>
 *   <script src="themeswitch.js"></script>
 * Add this to <head> BEFORE the stylesheet to avoid a flash of the wrong theme:
 *   <script>try{var t=localStorage.getItem("ts-theme")||"system";document.documentElement.dataset.theme=(t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))?"dark":"light"}catch(e){}</script>
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ts-theme";
  var CHOICES = ["light", "dark", "system"];
  var LABELS = { light: "Light", dark: "Dark", system: "System" };
  var ICONS = {
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    system: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'
  };
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function svg(name) {
    return '<svg class="ts-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  function getChoice() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return CHOICES.indexOf(saved) > -1 ? saved : "system";
    } catch (e) { return "system"; }
  }

  function resolved(choice) {
    return choice === "dark" || (choice === "system" && media.matches) ? "dark" : "light";
  }

  /* Apply the theme to <html> and refresh every toggle on the page */
  function apply(choice) {
    var theme = resolved(choice);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelectorAll("[data-themeswitch]").forEach(function (el) { update(el, choice); });
    document.dispatchEvent(new CustomEvent("themeswitch:change", { detail: { choice: choice, theme: theme } }));
  }

  function setChoice(choice) {
    try { localStorage.setItem(STORAGE_KEY, choice); } catch (e) { /* private mode */ }
    apply(choice);
  }

  /* ---------- Segmented control (radio group) ---------- */
  function buildSegmented(el) {
    el.classList.add("ts-segmented");
    el.setAttribute("role", "radiogroup");
    el.setAttribute("aria-label", el.getAttribute("aria-label") || "Color theme");
    el.innerHTML = CHOICES.map(function (c) {
      return '<button type="button" role="radio" data-choice="' + c + '">' + svg(c) + "<span>" + LABELS[c] + "</span></button>";
    }).join("");

    el.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-choice]");
      if (btn) setChoice(btn.dataset.choice);
    });

    // Arrow keys move between options, like native radio buttons
    el.addEventListener("keydown", function (e) {
      var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      var i = CHOICES.indexOf(getChoice());
      var next = CHOICES[(i + keys[e.key] + CHOICES.length) % CHOICES.length];
      setChoice(next);
      el.querySelector('[data-choice="' + next + '"]').focus();
    });
  }

  /* ---------- Icon menu ---------- */
  function buildMenu(el) {
    el.classList.add("ts-menu");
    var id = "ts-menu-" + Math.random().toString(36).slice(2, 8);
    el.innerHTML =
      '<button type="button" class="ts-trigger" aria-haspopup="menu" aria-expanded="false" aria-controls="' + id + '"></button>' +
      '<div class="ts-list" role="menu" id="' + id + '" hidden>' +
      CHOICES.map(function (c) {
        return '<button type="button" role="menuitemradio" data-choice="' + c + '">' + svg(c) + "<span>" + LABELS[c] + "</span></button>";
      }).join("") + "</div>";

    var trigger = el.querySelector(".ts-trigger");
    var list = el.querySelector(".ts-list");
    var items = Array.prototype.slice.call(list.querySelectorAll("[data-choice]"));

    function open() {
      list.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      var current = list.querySelector('[aria-checked="true"]') || items[0];
      current.focus();
    }
    function close(returnFocus) {
      list.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus) trigger.focus();
    }

    trigger.addEventListener("click", function () { list.hidden ? open() : close(false); });
    list.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-choice]");
      if (!btn) return;
      setChoice(btn.dataset.choice);
      close(true);
    });
    list.addEventListener("keydown", function (e) {
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
      if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
      if (e.key === "Escape") { e.preventDefault(); close(true); }
      if (e.key === "Tab") close(false);
    });
    document.addEventListener("click", function (e) {
      if (!el.contains(e.target) && !list.hidden) close(false);
    });
  }

  function update(el, choice) {
    el.querySelectorAll("[data-choice]").forEach(function (btn) {
      var on = btn.dataset.choice === choice;
      btn.setAttribute("aria-checked", String(on));
      if (btn.getAttribute("role") === "radio") btn.tabIndex = on ? 0 : -1;
    });
    var trigger = el.querySelector(".ts-trigger");
    if (trigger) {
      var icon = choice === "system" ? "system" : resolved(choice);
      trigger.innerHTML = svg(icon);
      trigger.setAttribute("aria-label", "Color theme: " + LABELS[choice]);
    }
  }

  function init() {
    document.querySelectorAll('[data-themeswitch="segmented"]').forEach(buildSegmented);
    document.querySelectorAll('[data-themeswitch="menu"]').forEach(buildMenu);
    apply(getChoice());
  }

  // Follow the device while "System" is selected
  media.addEventListener("change", function () { if (getChoice() === "system") apply("system"); });

  // Sync when the choice changes in another tab
  window.addEventListener("storage", function (e) { if (e.key === STORAGE_KEY) apply(getChoice()); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.Themeswitch = { set: setChoice, get: getChoice };
})();
