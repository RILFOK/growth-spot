"use client";
import { useEffect, useRef } from "react";
import { mountReader } from "./reader";
import type { Locale } from "@/shared/locales";

export function LegalReader({ docs, lang, slug }: { docs: unknown[]; lang: Locale; slug: string }) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    mountReader(docs, lang, slug);
  }, [docs, lang, slug]);
  return null;
}
