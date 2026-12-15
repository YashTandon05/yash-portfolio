export const DEFAULT_THEME = "dark";

const THEME_KEY = "theme";

// The root layout renders dark by default. Before first paint this restores a
// saved choice, or, on a first visit, follows the operating system's setting.
export const themeInitScript = `try {
  var saved = localStorage.getItem(${JSON.stringify(THEME_KEY)});
  var light = saved ? saved === "light" : matchMedia("(prefers-color-scheme: light)").matches;
  if (light) document.documentElement.dataset.theme = "light";
} catch {}`;

export function toggleTheme() {
  const root = document.documentElement;
  const nextTheme = root.dataset.theme === "light" ? DEFAULT_THEME : "light";

  root.dataset.theme = nextTheme;
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch {
    // The current page can still switch when storage is unavailable.
  }
}
