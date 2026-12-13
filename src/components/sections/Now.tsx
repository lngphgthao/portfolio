import { Cell, Output } from "@/components/Cell";
import { ui, type Locale } from "@/lib/i18n";
import { now } from "@/content/profile";

export function Now({ locale }: { locale: Locale }) {
  return (
    <Cell id="now" index={6} title={ui.sections.now[locale]}>
      <p className="mb-5 font-mono text-xs text-muted">
        # updated {now.updated} — {now.doing[locale]}
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <Output>
          <p className="mb-4 font-semibold">{ui.now.reading[locale]}</p>
          {/* bookshelf: book spines */}
          <div className="flex h-44 items-end gap-2 border-b-4 border-ochre/60 pb-0.5">
            {now.reading.map((b, i) => (
              <div
                key={b.title}
                title={`${b.title} — ${b.author}`}
                className="group relative flex cursor-default items-center justify-center rounded-t-sm px-1 text-white shadow-md transition-transform hover:-translate-y-3"
                style={{ background: b.color, height: `${80 + ((i * 13) % 20)}%`, width: 44 }}
              >
                <span className="max-h-[92%] rotate-180 overflow-hidden text-ellipsis whitespace-nowrap text-xs [writing-mode:vertical-rl]">{b.title}</span>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-1 text-sm">
            {now.reading.map((b) => (
              <li key={b.title}>
                <span className="font-medium">{b.title}</span> <span className="text-muted">— {b.author}</span>
              </li>
            ))}
          </ul>
        </Output>
        <Output>
          <p className="mb-4 font-semibold">{ui.now.listening[locale]}</p>
          <div className="space-y-4">
            {now.listening.map((m) => (
              <div key={m.title} className="group flex items-center gap-4">
                {/* vinyl record */}
                <div
                  className="relative h-16 w-16 shrink-0 rounded-full bg-neutral-900 group-hover:animate-spin-slow"
                  style={{ backgroundImage: "repeating-radial-gradient(circle, #1a1a1a 0 2px, #2a2a2a 2px 4px)" }}
                >
                  <span className="absolute inset-[34%] rounded-full" style={{ background: m.color }} />
                  <span className="absolute inset-[46%] rounded-full bg-paper" />
                </div>
                <div>
                  <p className="font-medium">{m.title}</p>
                  <p className="text-sm text-muted">{m.artist}</p>
                </div>
              </div>
            ))}
          </div>
        </Output>
      </div>
    </Cell>
  );
}
