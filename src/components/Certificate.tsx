"use client";

import Image from "next/image";
import { useCanScroll, SectionHeader, ScrollHint } from "./SectionParts";

const certificates = [
  { src: "/CertificateEnigma.jpeg", title: "Backend with Golang", issuer: "Enigma Camp" },
  {
    src: "/Rahman-Umardi-Belajar-Linux-dari-Nol-Sertifikat-Belajar-Linux-dari-Nol-LMS-ID-Networkers_page-0001.jpg",
    title: "Belajar Linux dari Nol",
    issuer: "ID-Networkers",
  },
  {
    src: "/Rahman-Umardi-Jaringan-Dasar-Sertifikat-Jaringan-Komputer-Dasar-LMS-ID-Networkers_page-0001.jpg",
    title: "Jaringan Komputer Dasar",
    issuer: "ID-Networkers",
  },
];

export default function Certifications() {
  const [containerRef, canScroll] = useCanScroll();

  return (
    <div className="wrap">
      <SectionHeader title="Certificates" />
      <div ref={containerRef} className="-mx-[clamp(1rem,4vw,3rem)] flex gap-5 overflow-x-auto snap-x snap-mandatory px-[clamp(1rem,4vw,3rem)] pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {certificates.map((c, i) => (
          <figure key={c.src} className="w-[min(85%,26rem)] shrink-0 snap-center lg:w-auto">
            <div className="overflow-hidden rounded-2xl bg-sheet p-2 ring-1 ring-rule">
              <Image src={c.src} alt={`${c.title} certificate`} width={1200} height={850} priority={i === 0} className="h-auto w-full rounded-xl" />
            </div>
            <figcaption className="mt-3">
              <span className="block font-display text-lg font-bold">{c.title}</span>
              <span className="text-sm text-slate">{c.issuer}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {canScroll && <ScrollHint>Swipe for more certificates.</ScrollHint>}
    </div>
  );
}
