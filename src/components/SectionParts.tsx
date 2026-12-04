"use client";

import { useEffect, useRef, useState } from "react";

// True when the element's content is wider than the element (so it can scroll sideways).
export function useCanScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkScroll = () => setCanScroll(el.scrollWidth > el.clientWidth);
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  return [ref, canScroll] as const;
}

// Left-aligned section heading: big display title, one plain sentence beside it.
export function SectionHeader({ title, note }: Readonly<{ title: string; note?: string }>) {
  return (
    <header className="mb-10 md:mb-14 lg:mb-16 grid gap-3 lg:grid-cols-[1fr_minmax(0,22rem)] lg:items-end border-b-2 border-ink pb-5">
      <h2 className="font-display text-[clamp(2.25rem,6.5vw,4.25rem)] font-extrabold tracking-[-0.03em] leading-[0.95] text-ink">
        {title}
      </h2>
      {note && <p className="max-w-[36rem] text-slate text-base leading-relaxed lg:text-right">{note}</p>}
    </header>
  );
}

export function ScrollHint({ children }: Readonly<{ children: string }>) {
  return <p className="pt-3 text-sm text-slate">{children}</p>;
}
