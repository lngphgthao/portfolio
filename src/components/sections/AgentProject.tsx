import { Icon } from "@/components/Icon";
import { OutLink } from "@/components/OutLink";
import { Tags } from "@/components/Section";
import { MemoryDemo } from "@/components/sections/MemoryDemo";
import { agentProject } from "@/content/profile";

/** The lead project: what it does, a demo of its one idea, the counts, then the detail on request. */
export function AgentProject() {
  const p = agentProject;

  return (
    <article aria-labelledby={`${p.slug}-title`} className="panel overflow-hidden">
      <div className="p-5">
        <h3 id={`${p.slug}-title`} className="text-2xl font-bold tracking-[-0.02em]">
          {p.name}
        </h3>
        <p className="mt-0.5 text-[0.9375rem] text-muted">{p.context}</p>
        <p className="mt-3 max-w-[36rem] text-lg leading-normal">{p.summary}</p>
      </div>

      <MemoryDemo />

      <div className="p-5">
        <table className="w-full text-left">
          <caption className="mb-1 text-left font-semibold">What memory changed in testing</caption>
          <thead className="text-[0.875rem] text-muted">
            <tr>
              <th scope="col" className="py-2 pr-3 font-normal">
                Measure
              </th>
              <th scope="col" className="w-[27%] py-2 pr-3 font-normal">
                Without
              </th>
              <th scope="col" className="w-[27%] py-2 font-normal">
                With
              </th>
            </tr>
          </thead>
          <tbody>
            {p.results.rows.map((r) => (
              <tr key={r.measure} className="border-t border-rule">
                <th scope="row" className="py-2.5 pr-3 font-normal">
                  {r.measure}
                </th>
                <td className="py-2.5 pr-3 font-mono text-[0.875rem] text-muted">{r.without}</td>
                <td className="py-2.5 font-mono text-[0.875rem] font-bold">{r.with}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-[0.875rem] text-muted">{p.results.note}</p>

        <h4 className="mt-7 font-semibold">My part</h4>
        <p className="mt-1 mb-4 max-w-[38rem]">{p.contribution}</p>
        <Tags items={p.tags} />
        <p className="mt-5">
          <OutLink href={p.repo} label="Source" of={p.name} />
        </p>
      </div>

      <details className="disclosure group border-t border-rule">
        <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 font-semibold transition-colors -outline-offset-4! hover:text-accent">
          How it works
          <Icon name="down" className="h-5 w-5 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className="px-5 pt-2 pb-6">
          <p className="max-w-[38rem] text-muted">One turn of the conversation, simplified. The two outlined steps read and write memory.</p>
          <ol className="mt-5">
            {p.graph.map((s, i) => (
              <li key={s.node} className="relative pb-4 last:pb-0 sm:grid sm:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] sm:items-start">
                {i < p.graph.length - 1 && <span aria-hidden="true" className="absolute top-4 bottom-0 left-6 w-px bg-muted/60" />}
                <div className={`relative rounded-lg border bg-raised px-3.5 py-2 ${s.memory ? "border-accent" : "border-rule"}`}>
                  <p className="font-semibold">{s.does}</p>
                  <p className="font-mono text-[0.8125rem] break-words text-muted">{s.node}</p>
                </div>
                {s.exit && (
                  <>
                    <span aria-hidden="true" className="mt-7 hidden border-t border-dashed border-muted sm:block" />
                    <div className="relative mt-2 ml-10 rounded-lg border border-dashed border-muted px-3.5 py-2 sm:mt-0 sm:ml-0">
                      <p className="text-[0.9375rem] leading-snug">{s.exit.when}</p>
                      <p className="mt-0.5 font-mono text-[0.8125rem] break-words text-muted">{s.exit.node}</p>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-8 max-w-[38rem] space-y-5">
            {p.details.map((d) => (
              <div key={d.title}>
                <h4 className="font-semibold">{d.title}</h4>
                <p className="mt-0.5 text-muted">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </details>
    </article>
  );
}
