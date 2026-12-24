import type { Metadata } from "next";
import Link from "next/link";
import { noteBodies } from "@/components/notes/bodies";
import { Page, PageHeader } from "@/components/Page";
import { notes } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return notes.find((n) => n.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary } = await find(params);
  return { title, description: summary };
}

export default async function NotePage({ params }: Props) {
  const note = await find(params);
  const Body = noteBodies[note.slug];
  const next = notes[(notes.indexOf(note) + 1) % notes.length];
  return (
    <Page>
      <article>
        <PageHeader title={note.title} lead={note.summary} />
        <div className="mt-8">
          <Body />
        </div>
      </article>
      <p className="mt-14 border-t border-rule pt-5">
        <span className="text-muted">Next note: </span>
        <Link href={next.href} className="text-link">
          {next.title}
        </Link>
      </p>
    </Page>
  );
}
