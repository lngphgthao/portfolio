"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createMosaic } from "@/lib/mosaic";
import { profile } from "@/content/profile";

/**
 * The photo between the brackets of the logo. The brackets start closed and open around it (globals.css) while it sharpens from large pixels.
 * Set its size with the height; the width follows.
 */
export function Portrait({ className }: { className: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = frame.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const picture = el.querySelector("img")!;
    const mosaic = createMosaic(picture, canvas.current!);
    const opening = () => el.querySelector(".portrait-photo")!.getAnimations().find((a) => a instanceof CSSAnimation && a.playState === "running");
    const sharpen = () => {
      const a = opening();
      if (a && !calm.matches) mosaic.sharpen(Number(a.currentTime ?? 0));
    };
    // The page may be ready before or after the brackets begin to move, and the photo may arrive later still.
    sharpen();
    el.addEventListener("animationstart", sharpen);
    picture.addEventListener("load", sharpen);
    return () => {
      mosaic.stop();
      el.removeEventListener("animationstart", sharpen);
      picture.removeEventListener("load", sharpen);
    };
  }, []);

  return (
    <div ref={frame} className={`portrait waits ${className}`}>
      <span aria-hidden="true" className="portrait-side portrait-left" />
      <div className="portrait-photo">
        <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={480} height={480} sizes="(min-width: 1280px) 16rem, 12rem" priority className="h-full w-full object-cover" />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      </div>
      <span aria-hidden="true" className="portrait-side portrait-right" />
    </div>
  );
}
