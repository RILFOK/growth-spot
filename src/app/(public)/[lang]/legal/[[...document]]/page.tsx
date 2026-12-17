import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import { isLocale } from "@/shared/locales";
import { LegalReader } from "@/features/legal/legal-reader";
import "../reader.css";

const slugs = ["offer", "consent", "privacy", "payment", "cookies", "requisites"];
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ document: [] }, ...slugs.map((slug) => ({ document: [slug] }))];
}
type DocumentData = {
  slug: string;
  draft: boolean;
  entries: unknown[];
  title: string;
  en: string;
  code: string;
  desc: string;
  descen: string;
  date: string;
};
export default async function Legal({ params }: { params: Promise<{ lang: string; document?: string[] }> }) {
  const { lang, document } = await params;
  const slug = document?.[0] ?? "documents";
  if (!isLocale(lang) || (document && (document.length > 1 || !slugs.includes(slug)))) notFound();
  const data = await readFile("private/legal.json", "utf8").catch((err: NodeJS.ErrnoException) => {
    if (err.code === "ENOENT") return "[]";
    throw err;
  });
  const docs = (JSON.parse(data) as DocumentData[])
    .filter((d) => d.draft === false && slugs.includes(d.slug))
    .map(({ slug: id, title, en, code, desc, descen, date, entries }) => ({
      slug: id,
      title,
      en,
      code,
      desc,
      descen,
      date,
      draft: false,
      entries: id === slug ? entries : [],
    }));
  if (!docs.length || (slug !== "documents" && !docs.some((d) => d.slug === slug))) notFound();
  return (
    <>
      <a className="skip" href="#main" id="skip">
        К содержанию
      </a>
      <header className="header">
        <div className="header-inner">
          <div className="row">
            <a className="brand" href={"/" + lang + "/legal/"}>
              <span className="dot"></span>
              <span>
                Growth <span>Spot</span>
              </span>
            </a>
            <span className="brand-context" id="context-label">
              Документы
            </span>
          </div>
          <div className="header-actions">
            <a className="btn desktop-home" id="home-link" href={"/" + lang + "/"}>
              ← На сайт
            </a>
            <div className="lang" role="group" aria-label="Language">
              <button data-lang="ru" aria-pressed="true">
                RU
              </button>
              <button data-lang="en" aria-pressed="false">
                EN
              </button>
            </div>
          </div>
        </div>
        <div className="reading-progress" aria-hidden="true">
          <i id="progress"></i>
        </div>
      </header>
      <div className="wrap">
        <nav className="crumb" id="crumb" aria-label="Навигация"></nav>
        <div className="legal-layout">
          <aside className="side" id="side" aria-label="Документы"></aside>
          <main className="main" id="main" tabIndex={-1}></main>
        </div>
      </div>
      <footer className="footer">
        <div className="wrap">
          <a className="brand" href={"/" + lang + "/legal/"}>
            <span className="dot"></span>
            <span>
              Growth <span>Spot</span>
            </span>
          </a>
          <span id="footer-note"></span>
          <div className="foot-links">
            <a href={"/" + lang + "/legal/requisites/"} id="foot-requisites">
              Реквизиты
            </a>
            <a href="mailto:hello@growth-spot.ru">hello@growth-spot.ru</a>
          </div>
        </div>
      </footer>
      <div className="toast" id="toast" role="status" hidden></div>
      <LegalReader docs={docs} lang={lang} slug={slug} />
    </>
  );
}
