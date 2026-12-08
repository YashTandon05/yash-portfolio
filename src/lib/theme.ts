export const DEFAULT_THEME = "dark";

const THEME_KEY = "theme";

// The root layout renders dark by default, including when storage is unavailable.
export const themeInitScript = `try {
  if (localStorage.getItem(${JSON.stringify(THEME_KEY)}) === "light") {
    document.documentElement.dataset.theme = "light";
  }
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
