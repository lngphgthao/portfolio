import Image from "next/image";
import { OutLink } from "@/components/OutLink";
import { PageHeader, Prose } from "@/components/Page";
import { AgentGraph } from "@/components/pages/AgentGraph";
import { Bars, ResultsTable } from "@/components/Results";
import { Section } from "@/components/Section";
import { Tags } from "@/components/Tags";
import { LiveReplay } from "@/components/sections/LiveReplay";
import { agentProject, legalScores, projects } from "@/content/profile";

const find = (slug: string) => projects.find((p) => p.slug === slug)!;

/** Label and text pairs, for parts of a system or limits of a result. */
function Points({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="panel divide-y divide-rule px-5">
      {items.map((d) => (
        <div key={d.title} className="grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[11rem_1fr]">
          <dt className="font-semibold">{d.title}</dt>
          <dd>{d.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Vectoriis() {
  const p = agentProject;
  return (
    <>
      <PageHeader code='projects.open("vectoriis")' title={p.name} lead={p.summary}>
        <p className="mt-3 text-muted">{p.program}</p>
        <div className="mt-5">
          <Tags items={p.tags} />
        </div>
        <p className="mt-5 flex flex-wrap gap-2">
          <OutLink href={p.repo} label="Source" of={p.name} />
        </p>
      </PageHeader>
      <LiveReplay n={2} />
      <Section id="problem" n={3} code="project.problem" title="The problem">
        <Prose>
          <p>A telesales agent usually forgets the customer the moment a call ends. When they come back, they have to explain everything again.</p>
          <p>Vectoriis keeps what the customer said across web chat, Telegram and voice, and gives the agent a short brief before it replies.</p>
        </Prose>
      </Section>
      <Section id="part" n={4} code='project.contribution("Thảo")' title="My part">
        <Prose>
          <p>{p.contribution}</p>
        </Prose>
      </Section>
      <Section id="turn" n={5} code="agent.graph.draw()" title="One turn, step by step">
        <p className="mb-5 max-w-[38rem] text-muted">Simplified. The two outlined steps read and write memory; dashed boxes are side paths.</p>
        <AgentGraph />
      </Section>
      <Section id="parts" n={6} code="agent.components" title="What the team built">
        <Points
          items={[
            { title: "Memory", text: "Three tiers: the current turn, the session, and long-term facts shared across channels." },
            { title: "Policy search", text: "Finds answers by meaning (BGE-M3) and by keyword (BM25), then merges both rankings." },
            { title: "Tools", text: "Five MCP servers cover the catalogue, stock, pricing, orders and customer records." },
            { title: "Guardrails", text: "Hide personal data, limit which tools can run, and check each reply against evidence." },
            { title: "Knowledge gaps", text: "Questions the agent can't answer go to a person. Approved answers are added and tested again, with no retraining." },
            { title: "Speech", text: "Vietnamese calls are transcribed locally as people speak." },
          ]}
        />
      </Section>
      <Section id="results" n={7} code="evaluate(agent, scenarios=32)" title="Results">
        <div className="panel p-5">
          <ResultsTable rows={[...p.results.rows, { measure: "Wrong price or promotion claims (lower is better)", without: "5 of 77", with: "4 of 99" }]} note={p.results.note} />
        </div>
        <Prose>
          <p className="mt-4">
            The first real answer took up to 6.0 seconds in 95% of turns, and model calls cost about 0.005 USD per conversation. {p.details[0].text}
          </p>
        </Prose>
      </Section>
      <Section id="limits" n={8} code="project.limits" title="What still falls short">
        <Prose>
          <p>{p.details[2].text}</p>
          <p>Reading the conversations by hand still turned up mistakes that the automatic scoring missed.</p>
        </Prose>
      </Section>
    </>
  );
}

function Legal() {
  const p = find("legal-slm");
  return (
    <>
      <PageHeader code='projects.open("legal-slm")' title={p.name} lead="Does a newer fine-tuning method help a small model answer Vietnamese legal questions? In our test, no.">
        <p className="mt-3 text-muted">Course project for Deep Learning, in a team of three, {p.year}</p>
        <div className="mt-5">
          <Tags items={p.tags} />
        </div>
        <p className="mt-5">{p.repo && <OutLink href={p.repo} label="Source" of={p.name} />}</p>
      </PageHeader>
      <Section id="question" n={2} code="project.question" title="The question">
        <Prose>
          <p>
            Training every weight of a language model needs hardware most students don&apos;t have. LoRA trains a small add-on instead. LoRA+ and PiSSA are newer variations that promise faster or better training.
          </p>
          <p>We fine-tuned the same 4B-parameter Vietnamese legal model with each one, in 4-bit precision, and compared the answers.</p>
        </Prose>
      </Section>
      <Section id="results" n={3} code='judge.score(methods=["LoRA", "LoRA+", "PiSSA"])' title="Results">
        <div className="panel p-5">
          <Bars items={legalScores.map((s) => ({ label: s.method, value: s.score }))} max={5} digits={2} />
          <p className="mt-4 text-[0.875rem] text-muted">Mean score out of 5 on 144 test answers, given by a Llama-3.3-70B judge.</p>
        </div>
        <Prose>
          <p className="mt-4">
            The averages differ by at most 0.08, while single answers vary by 0.6 to 0.9, so we don&apos;t claim a winner. All three did well on ethics and bias (about 4.7) and poorly on interpreting the law (about 1.8). That points to the model and
            data as the bottleneck, not the tuning method.
          </p>
        </Prose>
      </Section>
      <Section id="limits" n={4} code="project.limits" title="What to keep in mind">
        <Points
          items={[
            { title: "One run each", text: "Every method was trained once, so we can't separate small differences from luck." },
            { title: "Learning rates", text: "PiSSA used 1e-5 and LoRA used 2e-5, so the comparison isn't perfectly controlled." },
            { title: "An AI judge", text: "Language models have biases of their own when they grade answers." },
          ]}
        />
      </Section>
    </>
  );
}

function NatureExplorer() {
  const p = find("nature-explorer");
  return (
    <>
      <PageHeader code='projects.open("nature-explorer")' title={p.name} lead="A rabbit detective has five minutes to find five treasures and lift the curse on a forest.">
        <p className="mt-3 text-muted">Course project for Computer Graphics, in a team of four, {p.year}</p>
        <div className="mt-5">
          <Tags items={p.tags} />
        </div>
        <p className="mt-5 flex flex-wrap gap-2">
          {p.link && <OutLink href={p.link} label="Play in your browser" of={p.name} />}
          {p.repo && <OutLink href={p.repo} label="Source" of={p.name} />}
        </p>
      </PageHeader>
      {p.image && <Image src={p.image.src} alt={p.image.alt} width={1280} height={720} sizes="(min-width: 768px) 44rem, 100vw" className="mt-8 w-full rounded-[10px] border border-rule" />}
      <Section id="part" n={2} code='project.contribution("Thảo")' title="My part">
        <Prose>
          <p>I built the graphics core that everything else is drawn with: the camera that follows the rabbit, the lighting, the renderer, resizing, and the loop that draws each frame.</p>
          <p>My teammates built the forest and its models, the player and game rules, and the interface with its hints.</p>
        </Prose>
      </Section>
      <Section id="play" n={3} code="game.controls" title="How to play">
        <Points
          items={[
            { title: "Move", text: "W, A, S and D, or the arrow keys." },
            { title: "Look around", text: "Drag to turn the camera and scroll to zoom." },
            { title: "Pause", text: "Esc." },
            { title: "Goal", text: "Follow the clues and collect the treasures in order. The game is in Vietnamese." },
          ]}
        />
      </Section>
    </>
  );
}

export const projectViews: Record<string, { title: string; description: string; View: () => React.ReactNode }> = {
  vectoriis: { title: "Vectoriis", description: agentProject.summary, View: Vectoriis },
  "legal-slm": { title: "Fine-tuning for Vietnamese law", description: find("legal-slm").summary, View: Legal },
  "nature-explorer": { title: "Nature Explorer", description: find("nature-explorer").summary, View: NatureExplorer },
};
