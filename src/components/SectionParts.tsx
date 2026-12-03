"use client";

import { useEffect, useRef, useState } from "react";
import { HyperText } from "@/components/magicui/hyper-text";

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

export function SectionHeader({ title }: Readonly<{ title: string }>) {
  return (
    <div className="text-center mb-10">
      <div className="inline-block">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-wide">
          <HyperText>{title}</HyperText>
        </h2>
        <div className="mt-2 w-32 h-[1px] bg-gray-300 mx-auto" />
      </div>
    </div>
  );
}

export function ScrollHint({ children }: Readonly<{ children: string }>) {
  return (
    <div className="text-center py-3 text-sm text-gray-500 animate-pulse">
      ← {children} →
    </div>
  );
}
