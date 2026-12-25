import { iconButton } from "@/components/Controls";
import { Icon, type IconName } from "@/components/Icon";
import { profile } from "@/content/profile";

const socials: { href: string; label: string; icon: IconName }[] = [
  { href: `https://github.com/${profile.github}`, label: "GitHub", icon: "github" },
  { href: profile.linkedin, label: "LinkedIn", icon: "linkedin" },
  { href: `mailto:${profile.email}`, label: "Email", icon: "contact" },
];

/** GitHub, LinkedIn and email as icons: bare in the side menu, `boxed` as buttons in Contact. */
export function Socials({ boxed }: { boxed?: boolean }) {
  return (
    <ul className={boxed ? "flex gap-6" : "-ml-3 flex"}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            title={s.icon === "contact" ? profile.email : s.label}
            aria-label={s.label}
            className={boxed ? "button w-12 px-0" : iconButton}
          >
            <Icon name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
