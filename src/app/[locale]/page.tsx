import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { getGithubStats } from "@/lib/github";
import { profile } from "@/content/profile";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Highlights } from "@/components/sections/Highlights";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { GithubSection } from "@/components/sections/GithubSection";
import { Now } from "@/components/sections/Now";
import { Contact } from "@/components/sections/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { Cursor } from "@/components/Cursor";
import { HtmlLang } from "@/components/HtmlLang";

export const revalidate = 21600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const stats = await getGithubStats(profile.github);

  return (
    <>
      <HtmlLang locale={locale} />
      <Cursor />
      <CommandPalette locale={locale} />
      <Nav locale={locale} />
      <main className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <Hero locale={locale} />
        <About locale={locale} />
        <Highlights locale={locale} />
        <Projects locale={locale} />
        <Journey locale={locale} />
        <GithubSection locale={locale} stats={stats} />
        <Now locale={locale} />
        <Contact locale={locale} />
      </main>
      <footer className="border-t border-rule py-8 text-center font-mono text-xs text-muted">
        {locale === "vi" ? "Thiết kế & code bởi" : "Designed & built by"} {profile.handle}, {new Date().getFullYear()}
      </footer>
    </>
  );
}
