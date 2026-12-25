import { Contributions } from "@/components/Contributions";
import { profile } from "@/content/profile";
import { getContributions } from "@/lib/github";

/** `chart` adds a year of work on GitHub. If GitHub can't be read, only the last line shows. */
export async function Footer({ chart }: { chart?: boolean }) {
  const year = chart && (await getContributions(profile.github));
  const label = year && `${year.total.toLocaleString("en")} contributions on GitHub in the last year`;
  return (
    <footer className="mt-24 pb-10 text-[0.9375rem] text-muted">
      {year && label && (
        <>
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className="text-link mb-3 inline-flex min-h-11 items-center">
            {label}
          </a>
          <Contributions levels={year.levels} offset={year.offset} label={`Chart: ${label}`} />
        </>
      )}
      <p className="mt-6 flex flex-wrap justify-between gap-x-6 border-t border-rule pt-2">
        <span className="inline-flex min-h-11 items-center">
          {profile.handle}, {new Date().getFullYear()}
        </span>
        <a href={`https://github.com/${profile.github}/portfolio`} target="_blank" rel="noreferrer" className="text-link inline-flex min-h-11 items-center">
          Portfolio source
        </a>
      </p>
    </footer>
  );
}
