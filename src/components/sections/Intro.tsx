import Image from "next/image";
import { Cell } from "@/components/Cell";
import { Icon } from "@/components/Icon";
import { ui } from "@/lib/ui";
import { profile } from "@/content/profile";

export function Intro() {
  return (
    <header id="top" className="scroll-mt-20 pt-6 sm:pt-12">
      <Cell n={1} code="thao.introduce()" name="introduction">
        <div className="flex items-center gap-5 pt-3">
          {profile.photo && (
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={176}
              height={176}
              priority
              className="h-20 w-20 rounded-[10px] object-cover sm:h-22 sm:w-22"
            />
          )}
          <div>
            <h1 className="text-[clamp(1.75rem,7vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.025em] text-balance">{profile.name}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-muted">
              <Icon name="pin" className="h-4 w-4" />
              {profile.location}
            </p>
          </div>
        </div>

        <div className="mt-5 max-w-[40rem] space-y-3 text-lg leading-relaxed">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#contact" className="button button-primary">
            {ui.intro.cta}
          </a>
          <a href={profile.cv} target="_blank" rel="noreferrer" className="button">
            <Icon name="download" className="h-5 w-5 max-sm:hidden" />
            {ui.intro.cv}
          </a>
        </div>
      </Cell>
    </header>
  );
}
