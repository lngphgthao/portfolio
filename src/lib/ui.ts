export const navItems: { id: string; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const ui = {
  intro: {
    cta: "See my projects",
  },
  contact: {
    cv: "Download CV",
    intro: "I'm looking for AI/ML internships and roles. Drop a message and I'll reply within 24 hours.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    ok: "Message sent. I'll reply by email within 24 hours.",
    fail: "The message wasn't sent. Try again in a few minutes, or use the email button above.",
  },
  side: {
    label: "Side menu",
    hide: "Hide side menu",
    show: "Show side menu",
  },
  theme: "Switch light or dark theme",
} as const;
