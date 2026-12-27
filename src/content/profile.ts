
export const profile = {
  name: "Le Ngoc Phuong Thao",
  nativeName: "Lê Ngọc Phương Thảo",
  handle: "lngphthao",
  github: "lngphgthao",
  email: "phuongthao27102005@gmail.com",
  linkedin: "https://www.linkedin.com/in/lngphthao",
  cv: "/cv.pdf",
  location: "Ho Chi Minh City",
  photo: "/profile.jpg",
  pitch: "Interested in building end-to-end AI systems, from data to deployment.",
  goal: "",
  proof: "My team's telesales agent, Vectoriis, completed 32 of 32 test tasks with memory and 26 of 32 without it.",
  degree: { major: "Computer Science", school: "University of Information Technology, VNUHCMC", years: "2023–2027" },
  /** `note` is a smaller, quieter line under the value, such as the GPA on a 4-point scale. */
  facts: [
    { label: "GPA", value: ["8.82 / 10"] },
    { label: "Focus", value: ["NLP", "LLM agents"] },
    { label: "Languages", value: ["Vietnamese", "English"] },
  ] as { label: string; value: string[]; note?: string }[],
};

export const skills: { area: string; items: string[]; proof?: { slug: string; name: string } }[] = [
  { area: "LLM agents", items: ["LangGraph", "MCP", "Hybrid RAG", "Qdrant", "Langfuse"], proof: { slug: "vectoriis", name: "Vectoriis" } },
  { area: "Model training", items: ["PyTorch", "Hugging Face", "Unsloth", "Quantization"], proof: { slug: "legal-slm", name: "Fine-tuning for Vietnamese law" } },
  { area: "Backend and deployment", items: ["FastAPI", "PostgreSQL", "Docker"], proof: { slug: "vectoriis", name: "Vectoriis" } },
  { area: "Web", items: ["TypeScript", "React"], proof: { slug: "tet-planner", name: "Tet Planner" } },
  { area: "Everyday tools", items: ["Python", "SQL", "scikit-learn", "Pandas", "Git", "Linux"] },
];

export const certificates = [
  { name: "Google AI", skills: "AI applications in work and daily life.", when: "2026" },
  { name: "Google Agile Essentials", skills: "Agile methodology, Scrum, Kanban, sprint planning, product backlogs, user stories", when: "2025" },
  { name: "Google UX Design", skills: "User research, wireframing, prototyping, usability testing", when: "2025" },
  { name: "Google IT Automation with Python", skills: "Automate tasks with Python scripts; use Git, GitHub for version control; and manage IT resources at scale", when: "2025" },
];

export type Project = {
  slug: string;
  name: string;
  program: string;
  year: string;
  summary: string;
  tags: string[];
  badge?: string;
  linkLabel?: string;
  image?: { src: string; alt: string; height: number };
  link?: string;
  repo?: string;
};

export const agentProject = {
  slug: "vectoriis",
  name: "Vectoriis",
  program: "SUDO CODE 2026",
  year: "2026",
  summary: "A Vietnamese telesales agent that remembers each customer, so nobody has to explain themselves twice.",
  contribution: "I worked on the synthetic dataset, the agent graph, and the app and its deployment, in a team of three with a mentor.",
  tags: ["Python", "LangGraph", "MCP", "FastAPI", "Qdrant", "PostgreSQL", "Next.js", "Docker"],
  repo: "https://github.com/lngphgthao/sc2026-telesale-agent",
  example: {
    customer: "Ngọc",
    first: {
      when: "Web chat",
      text: "Ngọc asks about air purifiers and answers three questions before checking with her husband.",
      facts: [
        { label: "Room", value: "30 m²" },
        { label: "Budget", value: "8 million VND" },
        { label: "Young children", value: "None" },
        { label: "Suggested", value: "Samsung AX40" },
      ],
    },
    second: { when: "Phone, three days later", line: "Hello, I'm calling back about the Samsung AX40." },
    without: [
      { who: "agent", text: "Hello. Roughly how big is your room?" },
      { who: "agent", text: "What budget do you have in mind?" },
      { who: "agent", text: "Do you have young children at home?" },
    ],
    with: [
      { who: "agent", text: "Hello Ngọc. Have you talked it over with your husband?" },
      { who: "customer", text: "Yes, he agreed. I'll take that one." },
      { who: "agent", text: "It's 6,490,000 VND today. Where should we deliver it?" },
    ],
    note: "Adapted and translated from the project's synthetic dataset. An illustration, not a recorded run.",
  },
  results: {
    rows: [
      { measure: "Tasks completed", without: "26 of 32", with: "32 of 32" },
      { measure: "Context carried over", without: "0 of 104", with: "97 of 104" },
      { measure: "Redundant questions (lower is better)", without: "17 of 26", with: "2 of 11" },
    ],
    note: "Synthetic test scenarios, one run per version, scored automatically.",
  },
  graph: [
    { node: "input_guardrail", does: "Sorts the message", exit: { node: "handoff_to_human", when: "Medical question, or the customer wants a person" } },
    { node: "resolve_identity", does: "Finds the customer's record", exit: { node: "request_identity", when: "Name or phone number is missing" } },
    { node: "build_call_brief", does: "Recalls the first chat", memory: true },
    { node: "prefetch", does: "Looks up price and stock" },
    { node: "plan_step", does: "Writes a reply or picks a tool", exit: { node: "tools", when: "More data is needed, then back to planning" } },
    { node: "output_guardrail", does: "Checks the reply against evidence", exit: { node: "retry_node", when: "The reply needs fixing; a safe fallback follows if that fails" } },
    { node: "finalize_reply", does: "Sends the reply" },
    { node: "persist_turn", does: "Saves the turn for next time", memory: true },
  ] as { node: string; does: string; memory?: boolean; exit?: { node: string; when: string } }[],
  details: [
    {
      title: "Answers from policy",
      text: "The agent searches company policy by meaning and by keyword. A correct source appeared in the top five results for 54 of 59 labelled questions (Recall@5 of 91.5%).",
    },
    {
      title: "Synthetic data",
      text: "The team generated 301 transcripts from 202 simulated customers. Of those customers, 72 come back for more than one session.",
    },
    {
      title: "What still falls short",
      text: "Policy search wrongly declined 9 of 47 questions it could have answered. The automatic scores were not reviewed by hand, and the agent has not been tested with real customers.",
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "tet-planner",
    name: "Tet Planner",
    year: "2025",
    program: "NAB WeCamp Batch 9",
    badge: "Best Capstone Project",
    summary: "An app for planning Lunar New Year: budget, to-dos and visit schedules in one place.",
    tags: ["React", "TypeScript", "Zustand"],
    image: { src: "/projects/tet-planner.webp", alt: "Tet Planner home page with the headline Plan your Tet with absolute ease", height: 590 },
    link: "https://tetplanner-fe-t554.vercel.app",
    repo: "https://github.com/nab-wecamp-tetplanner/tetplanner-fe",
  },
  {
    slug: "legal-slm",
    name: "Fine-tuning for Vietnamese law",
    year: "2026",
    program: "CS431 - Deep Learning",
    summary: "We compared three ways to fine-tune a 4B-parameter legal model on limited hardware. An AI judge scored 144 test answers out of 5: too close to name a winner.",
    tags: ["PyTorch", "Hugging Face", "Unsloth", "Quantization"],
    repo: "https://github.com/TuTTC/LoRA-vs-PiSSA-LegalSLM",
  },
  {
    slug: "nature-explorer",
    name: "Nature Explorer",
    year: "2026",
    program: "CS105 - Computer Graphics",
    summary: "A 3D browser game where a rabbit detective searches a forest for five treasures. In a team of four, I built the graphics core: camera, lighting, renderer and render loop.",
    tags: ["Three.js", "JavaScript"],
    image: { src: "/projects/nature-explorer.webp", alt: "Nature Explorer title screen with the game logo over a forest", height: 720 },
    linkLabel: "Play",
    link: "https://cs105-computer-graphic.vercel.app",
    repo: "https://github.com/lngphgthao/cs105-computer-graphic",
  },
];

/** Work in progress. Deliberately without results or links until Thao is ready to show it. */
export const building = [
  { name: "Undergraduate thesis", text: "Mixture-of-Experts classifiers for Vietnamese and English text." },
  { name: "Incident investigation agent", text: "An LLM agent that looks for the root cause of microservice failures." },
];

/** Mean score out of 5 from a Llama-3.3-70B judge, as reported in the repository README. */
export const legalScores = [
  { method: "LoRA", score: 3.06 },
  { method: "LoRA+", score: 2.98 },
  { method: "PiSSA", score: 3.05 },
];

export type JourneyItem = { time: string; title: string; place: string; detail?: string };

export const journey: JourneyItem[] = [
  {
    time: "Sep 2023",
    title: "Started B.Sc. Computer Science",
    place: "University of Information Technology, VNUHCMC",
    detail: "Class leader of KHMT2023.4.",
  },
  {
    time: "Nov 2024",
    title: "Tempo Run 2024",
    place: "AI Club, Faculty of Computer Science, UIT, VNUHCMC",
    detail: "Signboard Detection Challenge.",
  },
  {
    time: "Aug 2025",
    title: "UIT Global Scholarship",
    place: "University of Information Technology, VNUHCMC",
    detail: "Awarded for an IELTS score of 7.5.",
  },
  {
    time: "Sep 2025",
    title: "UIT Data Science Challenge 2025",
    place: "Faculty of Information Science and Engineering, UIT, VNUHCMC",
    detail: "Took part in Section B: LLM Hallucination Detection.",
  },
  {
    time: "Dec 2025",
    title: "Outstanding Class Leader",
    place: "UIT Leader Club",
    detail: "For the 2024–2025 academic year.",
  },
  {
    time: "Dec 2025 - Mar 2026",
    title: "WeCamp - Batch 9",
    place: "NAB Innovation Center Vietnam",
    detail: "Joined a 10-week training program (part-time). My team (Winx) won Best Capstone Project for the Tet Planner project.",
  },
  {
    time: "May 2026",
    title: "SEMI Tech Zoomers Bootcamp 2026",
    place: "SEMICON Southeast Asia",
    detail: "Selected to attend a 4-day bootcamp to learn more about the semiconductor industry.",
  },
  {
    time: "Aug 2026 - Dec 2026",
    title: "SUDO CODE 2026",
    place: "Women Techmakers HCMC",
    detail: "Built Vectoriis in a team of three with a mentor.",
  },
];

/** Still to come, so it sits below today. */
export const ahead: JourneyItem = {
  time: "Mar 2027",
  title: "Expected graduation",
  place: "University of Information Technology, VNUHCMC",
};

export const now = {
  doing: "Undergraduate thesis",
  // reading: { title: "Designing Machine Learning Systems", author: "Chip Huyen" },
};
