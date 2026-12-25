import { Cell } from "@/components/Cell";
import { Footer } from "@/components/Footer";
import { NotebookBar } from "@/components/Kernel";

/** The left margin holds the In and Out counts. `home` is the portfolio itself: wider on large screens, with a year of GitHub at the end. */
export function Page({ home, children }: { home?: boolean; children: React.ReactNode }) {
  return (
    <div className={`mx-auto max-w-[47rem] px-5 sm:px-8 lg:pr-12 lg:pl-26 ${home ? "lg:max-w-[76rem]" : "lg:max-w-[56.5rem]"}`}>
      <NotebookBar />
      <main id="content">{children}</main>
      <Footer chart={home} />
    </div>
  );
}

/** Notebook pages open with a cell. Markdown pages leave out `code` and read as plain text. */
export function PageHeader({ code, title, lead, children }: { code?: string; title: string; lead?: string; children?: React.ReactNode }) {
  const body = (
    <>
      <h1 className="mt-3 font-serif text-[clamp(2.5rem,8vw,4rem)] leading-[1.06] font-light tracking-[-0.025em] text-balance">{title}</h1>
      {lead && <p className="mt-5 max-w-[38rem] font-serif text-[1.375rem] leading-snug">{lead}</p>}
      {children}
    </>
  );
  return (
    <header className="pt-6 lg:pt-4">
      {code ? (
        <Cell n={1} code={code} name="page introduction">
          {body}
        </Cell>
      ) : (
        body
      )}
    </header>
  );
}

/** A plain titled part of a page, without a cell. */
export function Part({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 pt-14">
      <h2 className="mb-4 font-serif text-[1.75rem] leading-tight tracking-[-0.02em]">{title}</h2>
      {children}
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[38rem] space-y-4 leading-relaxed">{children}</div>;
}
