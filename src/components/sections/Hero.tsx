"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ui, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";

/**
 * The one orchestrated moment: the first cell "types" its call, then its output appears.
 */
export function Hero({ locale }: { locale: Locale }) {
  const code = `thao.introduce(lang="${locale}")`;
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? code.length : 0);
  const done = typed >= code.length;

  useEffect(() => {
    if (reduce) return setTyped(code.length);
    setTyped(0);
    const id = setInterval(() => setTyped((n) => (n >= code.length ? (clearInterval(id), n) : n + 1)), 38);
    return () => clearInterval(id);
  }, [code, reduce]);

  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 md:grid md:grid-cols-[6rem_1fr] md:gap-x-8">
      {/* input line */}
      <div className="font-mono text-[0.8125rem] text-teal md:pt-1 md:text-right">In [0]:</div>
      <div className="mb-8 border-l-2 border-teal pl-5 font-mono text-[0.95rem] md:pl-7">
        <span>{code.slice(0, typed)}</span>
        {!done && <span className="caret ml-px inline-block w-[0.55em] bg-teal">&nbsp;</span>}
      </div>

      {/* output */}
      <div className="font-mono text-[0.8125rem] text-muted md:pt-4 md:text-right">{done ? "Out[0]:" : ""}</div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={done ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="grid items-center gap-10 pl-5 sm:grid-cols-[1fr_auto] md:pl-7"
      >
        <div>
          <h1 className="text-[clamp(3rem,9vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">{profile.name}</h1>
          <p className="mt-5 text-xl font-semibold text-teal">{profile.role[locale]}</p>
          <p className="mt-3 max-w-[34rem] text-muted">{profile.tagline[locale]}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-[0.95rem] font-medium">
            <a href="#contact" className="rounded-md bg-teal px-5 py-2.5 text-paper transition-opacity hover:opacity-90">
              {ui.hero.cta[locale]}
            </a>
            <a href={profile.cv} className="rounded-md border border-rule px-5 py-2.5 transition-colors hover:border-teal hover:text-teal">
              {ui.hero.cv[locale]}
            </a>
            <a
              href={`https://github.com/${profile.github}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-rule px-5 py-2.5 transition-colors hover:border-teal hover:text-teal"
            >
              GitHub
            </a>
          </div>
        </div>
        <figure className="w-44 justify-self-start sm:w-56">
          <Image src="/avatar.svg" alt={profile.name} width={400} height={400} priority unoptimized className="rounded-xl border border-rule" />
        </figure>
      </motion.div>
    </section>
  );
}
