/* Light / Dark / System theme switch.
   Loaded in <head> so the saved theme is applied before the page paints. */
(function () {
  const KEY = "riska-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getChoice() {
    try { return localStorage.getItem(KEY) || "system"; } catch (e) { return "system"; }
  }

  function apply(choice) {
    const dark = choice === "dark" || (choice === "system" && media.matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === choice));
    });
  }

  apply(getChoice());

  // Follow the operating system while "System" is selected
  media.addEventListener("change", () => {
    if (getChoice() === "system") apply("system");
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply(getChoice());
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.dataset.themeChoice;
        try { localStorage.setItem(KEY, choice); } catch (e) { /* storage blocked */ }
        apply(choice);
      });
    });
  });
})();
