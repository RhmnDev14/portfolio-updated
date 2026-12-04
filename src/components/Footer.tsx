"use client";

import { useState } from "react";
import { FiArrowUp, FiCheck, FiCopy, FiMapPin } from "react-icons/fi";
import { EMAIL, socialItems } from "@/components/contact";

const elsewhere = socialItems.filter((s) => !s.href.startsWith("mailto:"));

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the email is still a visible, selectable link.
    }
  };

  return (
    <footer className="bg-ink text-sheet">
      <div className="wrap pt-[clamp(4rem,9vw,7rem)] pb-8">
        <h2 className="max-w-4xl font-display text-[clamp(2.5rem,7.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          Need a backend that stays up? Let&apos;s talk.
        </h2>

        <div className="mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-gopher px-6 py-3.5 text-[clamp(1rem,2vw,1.25rem)] font-semibold text-ink transition-colors hover:bg-sheet"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-medium text-sheet/80 ring-1 ring-inset ring-sheet/25 transition-colors hover:bg-sheet/10 hover:text-sheet"
          >
            {copied ? <FiCheck size={17} aria-hidden className="text-gopher" /> : <FiCopy size={17} aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sheet/70">
          <FiMapPin size={17} aria-hidden className="shrink-0 text-gopher" />
          Based in Depok, West Java, Indonesia
        </p>

        <div className="mt-[clamp(4rem,9vw,6rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-sheet/15 pt-6 text-sm text-sheet/55">
          <p>© {new Date().getFullYear()} Rahman Umardi</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {elsewhere.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-sheet">
                {s.label}
              </a>
            ))}
            <a href="#home" className="group inline-flex items-center gap-1.5 text-sheet/80 hover:text-sheet">
              Back to top
              <FiArrowUp size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
