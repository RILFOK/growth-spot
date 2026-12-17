import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/shared/locales";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";

export const dynamicParams = false;
export const viewport = { colorScheme: "dark", themeColor: "#070709" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function PublicLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className="dark">
      <body className="antialiased selection:bg-[#EF4444]/30 selection:text-white">{children}</body>
    </html>
  );
}
