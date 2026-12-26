import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/Page";
import { AskFamily } from "@/components/pages/AskFamily";
import { Bars } from "@/components/Results";
import { Section } from "@/components/Section";
import { dogScores, subjects, topMarks, years, type SubjectCode } from "@/content/studies";

export const metadata: Metadata = { title: "Studies", description: "Course projects and subjects from Thao's Computer Science degree at UIT, VNU-HCM." };

function Project({ title, course, children }: { title: string; course: string; children: React.ReactNode }) {
  return (
    <article className="panel overflow-clip py-5">
      <div className="px-5">
        <h3 className="text-lg leading-snug font-semibold">{title}</h3>
        <p className="mt-0.5 text-[0.9375rem] text-muted">{course}</p>
      </div>
      {children}
    </article>
  );
}

/** The code in its own column, so names line up and wrap beside it. */
function Subject({ code }: { code: SubjectCode }) {
  return (
    <span className="flex items-baseline gap-3">
      <span className="w-[3.25rem] shrink-0 font-mono text-[0.8125rem] text-muted">{code}</span>
      <span lang="vi">{subjects[code]}</span>
    </span>
  );
}

export default function StudiesPage() {
  return (
    <Page>
      <PageHeader code="thao.studies()" title="Studies" lead="Computer Science at UIT, VNU-HCM, with most of my electives in language, vision and learning.">
        <p className="mt-3 text-muted">Sep 2023 to March 2027 (expected), GPA 8.82 / 10</p>
      </PageHeader>

      <Section id="coursework" n={2} code="studies.projects" title="What I built in class">
        <div className="space-y-4">
          <Project title="Answering questions with logic" course="Computational Semantics, team of two, 2026">
            <p className="mt-3 mb-4 max-w-[38rem] px-5">
              No neural network here. We turned a short Vietnamese story about a family into first-order logic, then let Prolog reason out the answers. I worked on the story and the code, and wrote up the question types and the vocabulary.
            </p>
            <AskFamily />
            <p className="mt-3 px-5 text-[0.875rem] text-muted">Translated and simplified from our report.</p>
          </Project>

          <Project title="Telling 120 dog breeds apart" course="Computer Vision, team of three, 2025">
            <p className="mt-3 mb-5 max-w-[38rem] px-5">
              We fed different image features to the same kind of classifier, a random forest, to see how much the features matter. They matter a lot. The hard cases were look-alikes such as the Eskimo dog and the Samoyed.
            </p>
            <div className="px-5">
              <Bars items={dogScores.map((d) => ({ label: d.features, value: d.accuracy }))} max={100} digits={1} lead />
              <p className="mt-3 text-[0.875rem] text-muted">Test accuracy in %, Stanford Dogs dataset. Three of the eleven setups we tried.</p>
            </div>
          </Project>

          <div className="grid gap-4 sm:grid-cols-2">
            <Project title="Guessing a film's genre from its plot" course="Natural Language Processing, team of three, 2025">
              <p className="mt-3 px-5">A film can have several of 19 genres at once. Our best BERT model reached a micro-F1 of 0.65, against 0.46 for logistic regression.</p>
            </Project>
            <Project title="Sorting patents by field" course="Information Retrieval, team of three, 2025">
              <p className="mt-3 px-5">
                A linear SVM reached 0.65 accuracy. Cleaning the text more carefully didn&apos;t raise the score, but cut its training from nearly five hours to just over two.
              </p>
            </Project>
          </div>
        </div>
        <p className="mt-4 text-muted">
          Two more have their own pages:{" "}
          <Link href="/projects/legal-slm" className="text-link text-ink">
            Fine-tuning for Vietnamese law
          </Link>{" "}
          and{" "}
          <Link href="/projects/nature-explorer" className="text-link text-ink">
            Nature Explorer
          </Link>
          .
        </p>
      </Section>

      <Section id="subjects" n={3} code='studies.marks.groupby("semester").mean()' title="Subjects">
        <h3 className="text-lg leading-snug font-semibold">Highest marks</h3>
        <p className="mt-0.5 text-[0.9375rem] text-muted">Specialised subjects where I scored 9 or more out of 10</p>
        <dl className="mt-3 mb-10 grid gap-x-10 sm:grid-cols-2">
          {topMarks.map((m) => (
            <div key={m.code} className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5">
              <dt>
                <Subject code={m.code} />
              </dt>
              <dd className="font-semibold tabular-nums">{m.mark}</dd>
            </div>
          ))}
        </dl>
        <h3 className="text-lg leading-snug font-semibold">Semester by semester</h3>
        <p className="mt-0.5 mb-6 max-w-[36rem] text-[0.9375rem] text-muted">Averages out of 10. They also count general subjects, which I left off the lists.</p>
        {years.map((y) => (
          <section key={y.year} className="border-t border-rule pt-5 pb-10 last:pb-0">
            <h4 className="flex items-baseline gap-3">
              <span className="font-serif text-[1.5rem] leading-tight tracking-[-0.015em]">{y.year}</span>
              <span className="font-mono text-[0.8125rem] text-muted">{y.when}</span>
            </h4>
            <div className="mt-4 grid gap-x-14 gap-y-8 sm:grid-cols-2">
              {y.semesters.map((s, i) => (
                <div key={i}>
                  <h5 className="flex items-baseline justify-between gap-4">
                    <span className="text-muted">Semester {i + 1}</span>
                    {s.average ? (
                      <span className="font-serif text-[1.75rem] leading-none tabular-nums">
                        <span className="sr-only">Average </span>
                        {s.average}
                      </span>
                    ) : (
                      <span className="text-[0.9375rem] text-accent">In progress</span>
                    )}
                  </h5>
                  <ul className="mt-3 space-y-1.5">
                    {s.subjects.map((code) => (
                      <li key={code}>
                        <Subject code={code} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </Section>
    </Page>
  );
}
