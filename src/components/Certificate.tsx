"use client";

import Image from "next/image";
import { useCanScroll, SectionHeader, ScrollHint } from "./SectionParts";

const images = [
"/CertificateEnigma.jpeg",
"/Rahman-Umardi-Belajar-Linux-dari-Nol-Sertifikat-Belajar-Linux-dari-Nol-LMS-ID-Networkers_page-0001.jpg",
"/Rahman-Umardi-Jaringan-Dasar-Sertifikat-Jaringan-Komputer-Dasar-LMS-ID-Networkers_page-0001.jpg",
];

export default function Carousel() {
  const [containerRef, canScroll] = useCanScroll();

  return (
  <section className="flex justify-center w-full py-10 px-4">
    {/* Lebar container tetap max-w-6xl */}
    <div className="w-full max-w-6xl mx-auto">
    <SectionHeader title="certification" />
        {/* Scrollable area */}
        <div
          ref={containerRef}
          className={`
            flex gap-4 px-4 py-12 md:p-8
            ${canScroll ? "justify-start" : "justify-center"}
            items-center overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100`}
          // 🚀 PERUBAHAN: Mengubah p-4 menjadi px-4 py-8. Ini meningkatkan padding atas dan bawah (tinggi) di mobile.
          style={{ scrollBehavior: "smooth" }}
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="flex-shrink-0 w-full snap-center flex justify-center items-center transition-transform duration-500 ease-in-out"
              // 🆕 MENGHAPUS padding (p-6) dari sini
            >
              <div className="relative w-full flex justify-center items-center">
                <Image
                  src={src}
                  alt={`certificate ${i + 1}`}
                  width={1920}
                  height={1080}
                  // 🆕 Meningkatkan max-h menjadi 50vh untuk mengimbangi penghapusan padding
                  className="w-full h-auto max-h-[100vh] lg:max-h-[50vh] object-contain border border-gray-300 rounded-xl shadow-md"
                  priority={i === 0}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint muncul hanya jika bisa scroll */}
        {canScroll && <ScrollHint>Swipe to view more certificates</ScrollHint>}
      </div>
  </section>
  );
}