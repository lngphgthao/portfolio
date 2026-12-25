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
            <Link href="/#projects" className="text-link mx-1.5">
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
        <ul>
          {languages.map((l) => (
            <li key={l.name} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-rule py-5 first:border-0 first:pt-2">
              <p lang={l.lang} className="greeting font-serif text-[clamp(2.25rem,7vw,3.25rem)] leading-tight font-light tracking-[-0.02em]">
                <Greeting text={l.greeting} />
              </p>
              <div className="sm:w-52">
                <h3 className="font-semibold">{l.name}</h3>
                <p className="text-muted">{l.level}</p>
              </div>
            </li>
          ))}
        </ul>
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

/** Vietnamese tone marks in kumquat, as in the name: the marked letter in colour, the plain one laid over it. */
function Greeting({ text }: { text: string }) {
  return [...text].map((letter, i) => {
    const plain = letter.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
    if (plain === letter) return letter;
    return (
      <span key={i} className="inline-grid">
        <span className="col-start-1 row-start-1 text-accent">{letter}</span>
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {plain}
        </span>
      </span>
    );
  });
}
