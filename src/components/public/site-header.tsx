import Link from "next/link";
import { locales, type Locale } from "@/shared/locales";

export function SiteHeader({ lang }: { lang: Locale }) {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:h-[72px] sm:px-8 lg:px-12">
        <Link href={`/${lang}/`} className="flex items-center gap-2.5 py-1">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-[0.16em] uppercase">
            Growth <span className="font-normal text-secondary">Spot</span>
          </span>
        </Link>
        <nav className="flex font-mono text-xs" aria-label={lang === "ru" ? "Язык" : "Language"}>
          {locales.map((locale) => (
            <Link
              key={locale}
              href={`/${locale}/`}
              hrefLang={locale}
              lang={locale}
              aria-current={lang === locale ? "page" : undefined}
              className="rounded px-3 py-2 text-secondary uppercase hover:text-ink aria-[current=page]:bg-panel aria-[current=page]:text-ink"
            >
              {locale}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
