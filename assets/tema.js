(() => {
  const storageKey = "zoran-erdeljan-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let preference;
  let toggle;

  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    themeColor?.setAttribute("content", dark ? "#191d18" : "#f7f3eb");
    toggle?.setAttribute("aria-pressed", String(dark));
  }

  function restoreTheme() {
    try {
      preference = localStorage.getItem(storageKey);
    } catch {
      // Keep the in-memory selection when storage is unavailable.
    }
    applyTheme();
  }

  restoreTheme();
  systemTheme.addEventListener?.("change", applyTheme);
  window.addEventListener("pageshow", restoreTheme);
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) restoreTheme();
  });

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Apply the selection even when storage is unavailable.
      }
      applyTheme();
    });
  });
})();
