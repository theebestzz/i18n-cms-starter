"use client";

import { HeroUIProvider } from "@heroui/react";
import { TranslationProvider } from "@/contexts/TranslationContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <TranslationProvider>{children}</TranslationProvider>
    </HeroUIProvider>
  );
}
