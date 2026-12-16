"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

/** Signs off with a familiar sight before Tet: a motorbike carrying a kumquat tree home. */
export function Footer() {
  const road = useRef<HTMLDivElement>(null);
  const [ride, setRide] = useState<"still" | "wait" | "go">("still");

  useEffect(() => {
    const el = road.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setRide("wait");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setRide("go");
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer className="mt-16 pb-10">
      <div ref={road} className="overflow-x-clip border-b border-rule">
        <div className="ride mx-auto w-32" data-ride={ride}>
          <Motorbike />
        </div>
      </div>
      <p className="flex flex-wrap justify-between gap-x-6 pt-2 text-[0.9375rem] text-muted">
        <span className="inline-flex min-h-11 items-center">
          {profile.name}, {new Date().getFullYear()}
        </span>
        <a href={`https://github.com/${profile.github}/portfolio`} target="_blank" rel="noreferrer" className="text-link inline-flex min-h-11 items-center">
          Portfolio source
        </a>
      </p>
    </footer>
  );
}

const fruit = [
  [38, 20],
  [27, 33],
  [47, 34],
  [36, 44],
  [22, 48],
  [51, 48],
];

function Motorbike() {
  return (
    <svg aria-hidden="true" viewBox="0 0 144 112" className="block w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className="load">
        <path d="M37 6c12 10 22 25 22 39 0 8-9 12-22 12s-22-4-22-12C15 31 25 16 37 6z" fill="var(--heat-3)" />
        {fruit.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#ffa742" />
        ))}
        <path d="M37 57v6" stroke="var(--muted)" strokeWidth="3" />
        <path d="M26 62h22l-3 14H29z" fill="#c4552d" />
      </g>
      <path d="M22 78h42l10 8h18l10-30" stroke="var(--ink)" strokeWidth="4" />
      <path d="M50 70h26c4 0 6 3 6 7H56c-4 0-6-3-6-7z" fill="var(--ink)" />
      <path d="M97 56c8 2 11 12 13 29l6 12" stroke="var(--ink)" strokeWidth="4" />
      <path d="M92 50h13l4-5" stroke="var(--ink)" strokeWidth="4" />
      <path d="M107 57l7 2" stroke="#ffa742" strokeWidth="5" />
      <path d="M70 86 32 97" stroke="var(--ink)" strokeWidth="4" />
      {[32, 116].map((x) => (
        <g key={x} className="wheel">
          <circle cx={x} cy="97" r="13" fill="var(--page)" stroke="var(--ink)" strokeWidth="4" />
          <path d={`M${x} 88v18M${x - 9} 97h18`} stroke="var(--muted)" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}
