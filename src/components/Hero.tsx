"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { FaRegFilePdf } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";
import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

// NOTE: Lanyard is imported directly (not via next/dynamic with ssr:false).
// Using dynamic ssr:false remounts the R3F <Canvas> and orphans its WebGL
// context ("THREE.WebGLRenderer: Context Lost"), leaving the canvas blank.
import Lanyard from "@/components/Lanyard";

const socialItems = [
  { href: "https://www.linkedin.com/in/rahman-umardi-9a750b25b/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://github.com/RhmnDev14", label: "GitHub", icon: FaGithub },
  { href: "https://wa.me/6281284502736", label: "WhatsApp", icon: FaWhatsapp },
  { href: "mailto:rahmanumardi@gmail.com", label: "Email", icon: FaEnvelope },
];

const stack = ["Go", "PostgreSQL", "Redis", "RabbitMQ", "gRPC", "Docker"];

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
            I build the services behind order management and field-service apps: APIs, queues,
            payment and logistics integrations that keep running when traffic doesn&apos;t behave.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Main stack">
            {stack.map((s) => (
              <li key={s} className="rounded-full border border-ink/20 px-3 py-1 text-sm text-ink/80">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              onClick={() => setShowPdf(true)}
              className="rounded-full bg-ink px-6 py-3 font-semibold text-sheet transition-colors hover:bg-gopher-deep"
            >
              Read my CV
            </button>
            <div className="flex items-center gap-1">
              {socialItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="grid size-11 place-items-center rounded-full text-ink/70 transition-colors hover:bg-ink/5 hover:text-gopher-deep"
                >
                  <item.icon size={20} />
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
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-slate lg:inset-x-auto lg:bottom-2 lg:right-2">Drag the badge</p>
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
        <div className="flex items-center justify-between px-4 py-3 border-b border-rule">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium hover:bg-ink/5"
          >
            <IoIosArrowBack size={18} /> Close
          </button>
          <span className="font-display font-bold">Curriculum vitae</span>
          <a
            href="/Rahman-Umardi-CV.pdf"
            download="CV-Rahman-Umardi.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-sheet hover:bg-gopher-deep"
          >
            <FaRegFilePdf size={15} /> Download
          </a>
        </div>
        <div className="flex-1 overflow-auto p-2">
          <PdfViewer file="/Rahman-Umardi-CV.pdf" />
        </div>
      </div>
    </dialog>
  );
}
