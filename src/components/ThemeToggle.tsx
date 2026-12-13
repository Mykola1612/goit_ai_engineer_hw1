"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import {
  applySavedTheme,
  getTheme,
  setTheme,
  subscribeToTheme,
  type Theme,
} from "@/lib/theme";

function getServerTheme(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getTheme,
    getServerTheme,
  );

  // In development, Strict Mode remounts <html> and drops the attribute that
  // the script in <head> has set. In production this changes nothing.
  useLayoutEffect(applySavedTheme, []);

  // The CSS, not the React state, places the thumb and picks its icon: both are
  // right before hydration, when the server cannot know the theme.
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark theme"
      onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}
      className="w-18 shrink-0 cursor-pointer rounded-full border border-neutral-500 p-0.75 outline-offset-2 outline-accent hover:border-accent focus-visible:border-accent focus-visible:outline-2"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full bg-amber-400 text-black transition-transform duration-500 ease-in-out *:col-start-1 *:row-start-1 *:size-5 *:transition-all *:duration-500 *:ease-in-out motion-reduce:transition-none motion-reduce:*:transition-none dark:translate-x-full"
      >
        <svg
          viewBox="0 0 24 24"
          className="fill-none stroke-current stroke-2 [stroke-linecap:round] dark:scale-0 dark:rotate-180 dark:opacity-0"
        >
          <circle cx="12" cy="12" r="4" className="fill-current" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="scale-0 -rotate-180 fill-current opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100"
        >
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
        </svg>
      </span>
    </button>
  );
}
