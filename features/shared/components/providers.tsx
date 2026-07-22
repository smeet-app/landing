"use client";

import { ThemeProvider } from "@/features/shared/components/theme-provider";
import { TailwindIndicator } from "@/features/shared/components/tailwind-indicator";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="smeet-theme"
    >
      {children}
      <TailwindIndicator />
    </ThemeProvider>
  );
}
