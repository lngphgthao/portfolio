import { Section } from "@/components/Section";
import { journey, now } from "@/content/profile";

/** Separate panels on one thread; the top one is today. */
export function Journey() {
  return (
    <Section id="journey" n={4} code="thao.journey[::-1]" title="Journey">
      <ol>
        <li className="panel px-5 py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="font-semibold">{now.doing}</h3>
            <p className="font-mono text-[0.8125rem] text-accent">now</p>
          </div>
          <p className="mt-0.5 text-muted">
            Reading <cite>{now.reading.title}</cite> by {now.reading.author}.
          </p>
        </li>
        {journey.map((j) => (
          <li key={j.title} className="relative pt-4">
            <span aria-hidden="true" className="absolute top-0 left-6 h-4 w-px bg-muted/60" />
            <div className="panel px-5 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="font-semibold">{j.title}</h3>
                <p className="font-mono text-[0.8125rem] text-muted">{j.time}</p>
              </div>
              <p>{j.place}</p>
              <p className="mt-0.5 text-muted">{j.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
