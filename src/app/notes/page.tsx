import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/Page";
import { notes } from "@/content/site";

export const metadata: Metadata = { title: "Notes", description: "Short notes on the maths behind machine learning." };

export default function NotesPage() {
  return (
    <Page>
      <PageHeader title="Notes" lead="I write things down to check that I understand them. These come from my study notes on the maths behind machine learning." />
      <ul className="mt-10">
        {notes.map((n) => (
          <li key={n.slug} className="border-t border-rule last:border-b">
            <Link href={n.href} className="group block py-5">
              <h2 className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em] transition-colors group-hover:text-accent">{n.title}</h2>
              <p className="mt-1 text-muted">{n.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
