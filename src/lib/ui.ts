import type { IconName } from "@/components/Icon";

export const navItems: { id: string; label: string; icon: IconName }[] = [
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "highlights", label: "Highlights", icon: "highlights" },
  { id: "journey", label: "Journey", icon: "journey" },
  { id: "github", label: "GitHub", icon: "github" },
  { id: "contact", label: "Contact", icon: "contact" },
];

export const ui = {
  intro: {
    cta: "Get in touch",
    cv: "Download CV",
  },
  contact: {
    intro: "I'm looking for AI/ML internships and roles. Drop a message and I'll reply within 24 hours.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    ok: "Message sent. I'll reply by email within 24 hours.",
    fail: "The message wasn't sent. Try again in a few minutes, or email me at the address above.",
  },
  palette: {
    label: "Command menu",
    open: "Open command menu",
    placeholder: "Type a command or search…",
    navigate: "Go to",
    actions: "Actions",
    theme: "Switch light or dark theme",
    copy: "Copy email address",
    copied: "Copied",
    empty: "No results.",
  },
} as const;
