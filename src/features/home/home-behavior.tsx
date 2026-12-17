"use client";
import { useEffect, useRef } from "react";
import type { Locale } from "@/shared/locales";
import { initialize } from "./initialize";

// Language and legal links load a new document. Initialize once after hydration.
export function HomeBehavior({ lang, bio, mail }: { lang: Locale; bio: string; mail: boolean }) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initialize(lang, bio, mail);
  }, [lang, bio, mail]);
  return null;
}
