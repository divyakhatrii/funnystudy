"use client";

import type { ReactNode } from "react";

import { ThemeProvider } from "./theme/ThemeProvider";
import { ThemeToggle } from "./theme/ThemeToggle";
import { InteractionFeedback } from "./InteractionFeedback";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <InteractionFeedback />
      <ThemeToggle />
      {children}
    </ThemeProvider>
  );
}
