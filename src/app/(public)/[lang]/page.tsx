import { notFound } from "next/navigation";
import { DirectContacts } from "@/components/public/direct-contacts";
import { isLocale, type Locale } from "@/shared/locales";

type HomeContent = {
  label: string;
  heading: [string, string, string, string];
  description: string;
  discuss: string;
};

const copy = {
  ru: {
    label: "Независимая веб-студия · Проектирование и разработка",
    heading: ["Разрабатываем сайты", "и", "веб-системы", "для бизнеса"],
    description:
      "Проектируем интерфейсы, разрабатываем веб-приложения и интегрируем сервисы под задачи вашего бизнеса. От первого обсуждения до запуска и дальнейшего развития.",
    discuss: "Обсудить проект",
  },
  en: {
    label: "Independent web studio · Design and development",
    heading: ["We build websites", "and", "web systems", "for businesses"],
    description:
      "We design interfaces, develop web applications and integrate services tailored to your business. From the first discussion to launch and further development.",
    discuss: "Discuss a project",
  },
} satisfies Record<Locale, HomeContent>;

type Props = { params: Promise<{ lang: string }> };

async function getHomeContent({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, ...copy[lang] };
}

export async function generateMetadata(props: Props) {
  const { heading, description } = await getHomeContent(props);
  return { title: `Growth Spot — ${heading.join(" ")}`, description };
}

export default async function HomePage(props: Props) {
  const { lang, label, heading, description, discuss } = await getHomeContent(props);
  const [first, conjunction, accent, last] = heading;

  return (
    <main id="top" className="hero-grid flex min-h-[calc(100svh-4.5rem)] items-center">
      <div className="mx-auto grid w-full max-w-[1380px] items-center gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:px-12 lg:py-20">
        <div className="space-y-6">
          <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-secondary">
            <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {label}
          </p>
          <h1 className="text-3xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-[52px]">
            {first}<br />
            {conjunction} <span className="text-accent">{accent}</span><br />
            {last}
          </h1>
          <p className="max-w-xl leading-relaxed text-secondary sm:text-lg">{description}</p>
          <a
            href="#contacts"
            className="inline-flex items-center gap-3 rounded-lg bg-[#dc2626] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#b91c1c] sm:text-base"
          >
            {discuss}
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <DirectContacts lang={lang} />
      </div>
    </main>
  );
}
