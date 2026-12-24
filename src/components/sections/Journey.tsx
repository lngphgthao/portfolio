import { Section } from "@/components/Section";
import { journey, now } from "@/content/profile";

/** Dates on the left, one thread down the middle that draws itself as you scroll. The top stop is today. */
export function Journey() {
  return (
    <Section major id="journey" n={4} code="thao.journey[::-1]" title="Journey" lead="From today, back to my first year at UIT.">
      <ol className="relative">
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-[5px] w-0.5 bg-rule sm:left-[11.3125rem]">
          <span className="thread block h-full bg-accent" />
        </span>
        <Stop time="now" title={now.doing} current>
          <p className="text-muted">
            Reading <cite>{now.reading.title}</cite> by {now.reading.author}.
          </p>
        </Stop>
        {journey.map((j) => (
          <Stop key={j.title} time={j.time} title={j.title}>
            <p>{j.place}</p>
            <p className="max-w-[38rem] text-muted">{j.detail}</p>
          </Stop>
        ))}
      </ol>
    </Section>
  );
}

function Stop({ time, title, current, children }: { time: string; title: string; current?: boolean; children: React.ReactNode }) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-14 sm:pl-0">
      <span aria-hidden="true" className={`absolute top-2 left-0 h-3 w-3 rounded-full border-2 border-accent sm:left-[11rem] ${current ? "bg-accent" : "bg-page"}`} />
      <p className={`font-mono text-[0.8125rem] leading-7 sm:text-right ${current ? "text-accent" : "text-muted"}`}>{time}</p>
      <div>
        <h3 className="font-serif text-[1.375rem] leading-7 tracking-[-0.01em]">{title}</h3>
        {children}
      </div>
    </li>
  );
}
