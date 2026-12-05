(() => {
  "use strict";
  const root = document.documentElement;
  const storageKey = "matteo-albini.appearance";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const validChoice = value => ["light", "dark"].includes(value) ? value : "system";
  let choice = "system";
  try {
    choice = validChoice(localStorage.getItem(storageKey));
  } catch { /* The control also works when browser storage is unavailable. */ }

  function apply() {
    const resolved = choice === "system" ? (system.matches ? "dark" : "light") : choice;
    const changed = root.dataset.theme !== resolved;
    root.dataset.theme = resolved;
    root.dataset.themeMode = choice;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = resolved === "dark" ? "#10120f" : "#ffffff";
    const selector = document.querySelector("#appearance");
    if (selector) selector.value = choice;
    if (changed) window.dispatchEvent(new Event("notebook-theme-change"));
  }

  apply();
  document.addEventListener("DOMContentLoaded", () => {
    const selector = document.querySelector("#appearance");
    if (!selector) return;
    selector.value = choice;
    selector.addEventListener("change", () => {
      choice = validChoice(selector.value);
      try {
        if (choice === "system") localStorage.removeItem(storageKey);
        else localStorage.setItem(storageKey, choice);
      } catch { /* Keep this tab's choice for the current visit. */ }
      apply();
    });
  });
  system.addEventListener("change", () => { if (choice === "system") apply(); });
  window.addEventListener("storage", event => {
    if (event.key !== storageKey && event.key !== null) return;
    choice = validChoice(event.newValue);
    apply();
  });
})();
