import { Section } from "@/components/Section";
import { ahead, journey, now } from "@/content/profile";

/** Dates on the left, one thread down the middle that draws itself as you scroll. Oldest first; what is still to come sits below today. */
export function Journey() {
  return (
    <Section major id="journey" n={4} code="thao.journey()" title="Journey" lead="A lookback at my journey from my first year at UIT to graduation.">
      <ol className="relative">
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-[5px] w-0.5 bg-rule sm:left-[11.3125rem]">
          <span className="thread block h-full bg-accent" />
        </span>
        {journey.map((j) => (
          <Stop key={j.title} time={j.time} title={j.title}>
            <p>{j.place}</p>
            <p className="max-w-[38rem] text-muted">{j.detail}</p>
          </Stop>
        ))}
        <Stop time="now" title={now.doing} state="now">
          {/* <p className="text-muted">
            Reading <cite>{now.reading.title}</cite> by {now.reading.author}.
          </p> */}
        </Stop>
        <Stop time={ahead.time} title={ahead.title} state="ahead">
          <p>{ahead.place}</p>
        </Stop>
      </ol>
    </Section>
  );
}

function Stop({ time, title, state, children }: { time: string; title: string; state?: "ahead" | "now"; children?: React.ReactNode }) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-14 sm:pl-0">
      <span aria-hidden="true" className={`absolute top-2 left-0 h-3 w-3 rounded-full border-2 sm:left-[11rem] ${state === "ahead" ? "border-muted" : "border-accent"} ${state === "now" ? "bg-accent" : "bg-page"}`} />
      <p className={`font-mono text-[0.8125rem] leading-7 sm:text-right ${state === "now" ? "text-accent" : "text-muted"}`}>{time}</p>
      <div>
        <h3 className="font-serif text-[1.375rem] leading-7 tracking-[-0.01em]">{title}</h3>
        {children}
      </div>
    </li>
  );
}
