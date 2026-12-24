"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { allPages, home } from "@/content/site";

/** True while any cell runs. */
export function useKernel() {
  const [running, setRunning] = useState(0);
  useEffect(() => {
    const onKernel = (e: Event) => setRunning((r) => r + (e as CustomEvent<number>).detail);
    window.addEventListener("kernel", onKernel);
    return () => window.removeEventListener("kernel", onKernel);
  }, []);
  return running > 0;
}

export function KernelLight({ busy }: { busy: boolean }) {
  return <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full transition-colors ${busy ? "bg-accent" : "bg-(--leaf)"}`} />;
}

/** The strip above a page: which file is open and, for notebooks, whether the kernel is busy. Phones show this in the top bar instead. */
export function NotebookBar() {
  const busy = useKernel();
  const path = usePathname();
  const file = (allPages.find((p) => p.href === path) ?? home).file;
  return (
    <div className="waits hidden h-14 items-center justify-between font-mono text-[0.8125rem] text-muted lg:flex">
      <p>{file}</p>
      {file.endsWith(".ipynb") && (
        <p className="flex items-center gap-2">
          Python 3, {busy ? "busy" : "idle"}
          <KernelLight busy={busy} />
        </p>
      )}
    </div>
  );
}
