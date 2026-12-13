export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const DARK_SYSTEM_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before the first paint, so a saved theme never flashes.
 * Without a saved theme there is no data-theme and the CSS follows the system.
 */
export const THEME_SCRIPT = `try{const t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readSavedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function applySavedTheme() {
  const theme = readSavedTheme();
  if (theme) {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function getTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") {
    return chosen;
  }
  return window.matchMedia(DARK_SYSTEM_QUERY).matches ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked or full: the theme still works until a reload.
  }
  notify();
}

// The storage event fires only in the other open tabs. Its key is null when
// the whole storage was cleared.
function handleStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) {
    applySavedTheme();
    notify();
  }
}

// Back or Forward can restore a frozen copy of the page. It got no storage
// events while frozen, so the saved theme is read again. When storage is
// blocked there is nothing to read: keep the theme that is on the page.
function handlePageShow(event: PageTransitionEvent) {
  if (event.persisted && readSavedTheme()) {
    applySavedTheme();
    notify();
  }
}

export function subscribeToTheme(onChange: () => void) {
  const systemTheme = window.matchMedia(DARK_SYSTEM_QUERY);
  if (listeners.size === 0) {
    window.addEventListener("storage", handleStorage);
    window.addEventListener("pageshow", handlePageShow);
  }
  listeners.add(onChange);
  systemTheme.addEventListener("change", onChange);

  return () => {
    listeners.delete(onChange);
    systemTheme.removeEventListener("change", onChange);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("pageshow", handlePageShow);
    }
  };
}
