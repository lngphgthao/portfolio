import { agentProject } from "@/content/profile";

/** One turn of the conversation, top to bottom, with side paths to the right. */
export function AgentGraph() {
  const { graph } = agentProject;
  return (
    <ol>
      {graph.map((s, i) => (
        <li key={s.node} className="relative pb-4 last:pb-0 sm:grid sm:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] sm:items-start">
          {i < graph.length - 1 && <span aria-hidden="true" className="absolute top-4 bottom-0 left-6 w-px bg-muted/60" />}
          <div className={`relative rounded-lg border bg-raised px-3.5 py-2 ${s.memory ? "border-accent" : "border-rule"}`}>
            <p className="font-semibold">{s.does}</p>
            <p className="font-mono text-[0.8125rem] break-words text-muted">{s.node}</p>
          </div>
          {s.exit && (
            <>
              <span aria-hidden="true" className="mt-7 hidden border-t border-dashed border-muted sm:block" />
              <div className="relative mt-2 ml-10 rounded-lg border border-dashed border-muted bg-page px-3.5 py-2 sm:mt-0 sm:ml-0">
                <p className="text-[0.9375rem] leading-snug">{s.exit.when}</p>
                <p className="mt-0.5 font-mono text-[0.8125rem] break-words text-muted">{s.exit.node}</p>
              </div>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
