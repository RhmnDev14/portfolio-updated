"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { FiDownload, FiFileText, FiX } from "react-icons/fi";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

// NOTE: Lanyard is imported directly (not via next/dynamic with ssr:false).
// Using dynamic ssr:false remounts the R3F <Canvas> and orphans its WebGL
// context ("THREE.WebGLRenderer: Context Lost"), leaving the canvas blank.
import Lanyard from "@/components/Lanyard";

// Brand colours. WhatsApp uses its darker teal (#128C7E) because the bright #25D366
// is too faint on the light background (below 3:1 contrast for an icon).
const socialItems = [
  { href: "https://www.linkedin.com/in/rahman-umardi-9a750b25b/", label: "LinkedIn", icon: FaLinkedin, color: "#0A66C2" },
  { href: "https://github.com/RhmnDev14", label: "GitHub", icon: FaGithub, color: "#181717" },
  { href: "https://wa.me/6281284502736", label: "WhatsApp", icon: FaWhatsapp, color: "#128C7E" },
  { href: "mailto:rahmanumardi@gmail.com", label: "Gmail", icon: SiGmail, color: "#EA4335" },
];

const CV_FILE = "/Rahman-Umardi-CV.pdf";
const CV_DOWNLOAD_NAME = "CV-Rahman-Umardi.pdf";

const PdfViewer = dynamic(() => import("@/components/PdfViewer"), { ssr: false });

export default function Hero({ showPdf, setShowPdf }: Readonly<{ showPdf: boolean; setShowPdf: (value: boolean) => void }>) {
  useEffect(() => {
    document.body.style.overflow = showPdf ? "hidden" : "auto";
  }, [showPdf]);

  return (
    <section className="relative wrap pt-16 pb-12 lg:pt-[clamp(6rem,12vw,8rem)]">
      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-4 items-center">
        <div>
          <p className="inline-flex items-start gap-2 text-sm font-medium text-slate mb-6">
            <span className="relative mt-1.5 flex size-2.5 shrink-0">
              <span className="absolute inline-flex size-full rounded-full bg-gopher opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-gopher" />
            </span>
            <span>Backend developer at PT Bank Rakyat Indonesia</span>
          </p>

          <h1 className="font-display font-extrabold text-ink tracking-[-0.045em] leading-[0.86] hero-name">
            Rahman
            <br />
            Umardi
          </h1>

          <p className="mt-[clamp(1.5rem,3vw,2rem)] max-w-[34rem] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed text-ink/80">
            Behind every tap in an app, a backend has to answer fast and never lose data. That&apos;s
            the part I build, mostly in Go.
          </p>

          <div className="mt-[clamp(2rem,4vw,2.5rem)] flex flex-wrap items-center gap-5">
            {/* One pill, two actions: read the CV here, or download the PDF. */}
            <div className="inline-flex items-stretch rounded-full bg-ink text-sheet">
              <button
                onClick={() => setShowPdf(true)}
                className="inline-flex items-center gap-2.5 rounded-l-full py-3 pl-5 pr-4 font-semibold transition-colors hover:bg-gopher-deep"
              >
                <FiFileText size={19} aria-hidden />
                View CV
              </button>
              <span aria-hidden className="my-2.5 w-px bg-sheet/25" />
              <a
                href={CV_FILE}
                download={CV_DOWNLOAD_NAME}
                aria-label="Download CV as PDF"
                title="Download PDF"
                className="group inline-flex items-center rounded-r-full pl-3.5 pr-4 transition-colors hover:bg-gopher-deep"
              >
                <FiDownload size={19} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
            <div className="flex items-center gap-1">
              {socialItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  style={{ color: item.color }}
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/5"
                >
                  <item.icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 3D lanyard badge (drag the card!) */}
        {/* Badge size follows canvas height (fixed camera), so phones get a shorter,
            narrower canvas: smaller card, strap entering from the top, and side
            gutters left free for scrolling the page. */}
        <div className="relative order-first mx-auto w-full max-w-[24rem] sm:max-w-[30rem] lg:order-none lg:max-w-none">
          <Lanyard
            frontImage="/profile.jpeg"
            transparent
            fov={13}
            position={[0, 0, 22]}
            className="relative z-0 w-full h-[clamp(340px,52svh,440px)] sm:h-[clamp(420px,58svh,540px)] lg:h-[clamp(480px,75svh,640px)] cursor-grab"
          />
          <p className="pointer-events-none absolute inset-x-0 bottom-[9%] text-center text-xs text-slate">Drag the badge</p>
        </div>
      </div>

      {showPdf && <CvDialog onClose={() => setShowPdf(false)} />}
    </section>
  );
}

// Native modal <dialog>: keeps focus inside, closes on Esc, and makes the page behind it inert.
function CvDialog({ onClose }: Readonly<{ onClose: () => void }>) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Curriculum vitae"
      onClose={onClose}
      className="w-[calc(100%-1.5rem)] max-w-5xl h-[calc(100dvh-1.5rem)] sm:h-[90dvh] max-h-none p-0 bg-sheet rounded-2xl shadow-2xl overflow-hidden backdrop:bg-ink/70"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-rule py-2.5 pl-4 pr-2.5">
          <span className="mr-auto font-display text-lg font-bold">Curriculum vitae</span>
          <a
            href={CV_FILE}
            download={CV_DOWNLOAD_NAME}
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-sheet transition-colors hover:bg-gopher-deep"
          >
            <FiDownload size={16} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
            Download PDF
          </a>
          <button
            onClick={onClose}
            aria-label="Close CV"
            title="Close"
            className="grid size-10 place-items-center rounded-full text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <FiX size={20} aria-hidden />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-2">
          <PdfViewer file={CV_FILE} />
        </div>
      </div>
    </dialog>
  );
}
