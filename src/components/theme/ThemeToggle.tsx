"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";

import { useTheme } from "./ThemeProvider";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

// Light/dark slider pinned to the top right of every page. The knob glides
// across the track and the page crossfades between themes.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Dark mode on. Switch to light mode" : "Dark mode off. Switch to dark mode";

  // The saved theme loads a frame after hydration; hold off on the slide
  // animation until then so the knob doesn't glide on page load.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(id);
  }, []);

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    const doc = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduceMotion) {
      doc.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  };

  return (
    <button
      id="theme-toggle"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      data-ready={ready || undefined}
      className="theme-switch fixed right-3 top-3 z-50 sm:right-4 sm:top-3.5"
    >
      <span className="theme-switch-track" aria-hidden>
        <SunIcon className="theme-switch-glyph theme-switch-glyph-sun" />
        <MoonIcon className="theme-switch-glyph theme-switch-glyph-moon" />
        <span className="theme-switch-knob">
          <SunIcon className="theme-switch-knob-icon theme-switch-knob-sun" />
          <MoonIcon className="theme-switch-knob-icon theme-switch-knob-moon" />
        </span>
      </span>
    </button>
  );
}
