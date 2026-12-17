import "@/app/globals.css";
import { SiteHeader } from "@/components/public/site-header";
import { Hero } from "@/components/public/hero";
import { Services } from "@/components/public/services";
import { Projects } from "@/components/public/projects";
import { Approach } from "@/components/public/approach";
import { Process } from "@/components/public/process";
import { About } from "@/components/public/about";
import { Faq } from "@/components/public/faq";
import { ContactSection } from "@/components/public/contact-section";
import { SiteFooter } from "@/components/public/site-footer";
import { Dialogs } from "@/components/public/dialogs";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { isLocale } from "@/shared/locales";
import { getProfile } from "@/server/content/profile";
import { HomeBehavior } from "@/features/home/home-behavior";
import { mailEnabled } from "@/server/contact/settings";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return {
    title:
      lang === "ru"
        ? "Growth Spot — Разработка сайтов и веб-систем для бизнеса"
        : "Growth Spot — Web development and web systems for businesses",
    alternates: { languages: { ru: "/ru/", en: "/en/" } },
  };
}
export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  await connection();
  const profile = await getProfile(lang);
  return (
    <>
      <SiteHeader lang={lang} />
      <main>
        <Hero lang={lang} />
        <Services lang={lang} />
        <Projects lang={lang} />
        <Approach lang={lang} />
        <Process lang={lang} />
        <About lang={lang} profile={profile} />
        <Faq lang={lang} />
        <ContactSection lang={lang} profile={profile} />
      </main>
      <SiteFooter lang={lang} profile={profile} />
      <Dialogs lang={lang} />
      <HomeBehavior lang={lang} bio={profile.bio} mail={mailEnabled()} />
    </>
  );
}
