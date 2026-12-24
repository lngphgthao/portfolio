import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader, Part, Prose } from "@/components/Page";
import { favouriteSeries, languages, readingList, uniLife } from "@/content/about";

export const metadata: Metadata = { title: "About me", description: "Uni life, languages, books and films: the side of Thao that doesn't fit on a CV." };

export default function AboutPage() {
  return (
    <Page>
      <PageHeader title="Hi, I'm Thảo" lead="The parts of me that don't fit on a CV." />
      <div className="mt-6">
        <Prose>
          <p>
            I study Computer Science at UIT in Ho Chi Minh City. What I like most sits where language meets machines: how a computer can make sense of what people say, in Vietnamese especially.
          </p>
          <p>
            When I&apos;m not training models, I&apos;m probably looking after my class, out with a volunteer campaign, or practising Korean. For the work itself, see{" "}
            <Link href="/#projects" className="text-link">
              my projects
            </Link>
            .
          </p>
        </Prose>
      </div>

      <Part title="Uni life">
        <ol className="space-y-4">
          {uniLife.map((u) => (
            <li key={u.title} className="grid gap-x-6 border-t border-rule pt-4 sm:grid-cols-[9rem_1fr]">
              {u.when && <p className="font-mono text-[0.8125rem] leading-[1.7rem] text-muted">{u.when}</p>}
              <div className="sm:col-start-2">
                <h3 className="font-semibold">{u.title}</h3>
                <p>{u.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Part>

      <Part title="Three ways to say hello">
        <ul className="grid gap-4 sm:grid-cols-3">
          {languages.map((l) => (
            <li key={l.name} className="panel p-5">
              <p lang={l.lang} className="flex min-h-11 items-center text-xl font-semibold">
                {l.pieces.map((p, i) => (
                  <span key={p} className={`token rounded-[5px] px-1.5 py-1 whitespace-pre ${i % 2 ? "bg-accent text-accent-ink" : "bg-raised"}`} style={{ animationDelay: `${300 + i * 220}ms` }}>
                    {p}
                  </span>
                ))}
              </p>
              <h3 className="mt-3 font-semibold">{l.name}</h3>
              <p className="text-muted">{l.level}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.875rem] text-muted">Language models read text in small pieces called tokens. The blocks show how these greetings might be split.</p>
      </Part>

      <Part title="A series I love">
        <p>
          <cite className="font-semibold not-italic">{favouriteSeries.title}</cite> by {favouriteSeries.author}. {favouriteSeries.text}
        </p>
      </Part>

      <Part title="Reading list">
        <ul className="panel divide-y divide-rule px-5">
          {readingList.map((b) => (
            <li key={b.title} className="flex flex-wrap items-baseline justify-between gap-x-6 py-3.5">
              <p>
                <cite className="font-semibold not-italic">{b.title}</cite>
                <span className="block text-muted">{b.author}</span>
              </p>
              <p className={`text-[0.9375rem] ${b.status === "Reading now" ? "text-accent" : "text-muted"}`}>{b.status}</p>
            </li>
          ))}
        </ul>
      </Part>
    </Page>
  );
}
