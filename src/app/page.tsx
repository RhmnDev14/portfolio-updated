// Di file Home.tsx
"use client";

import { useState } from "react"; // Tambahkan import useState
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import Certifications from "@/components/Certificate";
import Projects from "@/components/Projects";
import EducationList from "@/components/Education";
import WorkExperience from "@/components/WorkExperience";
import { SkillGrid } from "@/components/Skills";
import Reveal from "@/components/Reveal";

// 🆕 Definisikan Tipe untuk Data Pengalaman dan Pendidikan (Untuk Menghilangkan Implicit Any)
interface EducationItem {
    date: string;
    company: string;
    logoUrl: string;
    jurusan: string;
    description: string;
}

interface ExperienceItem {
    company: string;
    logoUrl?: string;
    position: string;
    startDate: string;
    endDate?: string; // endDate bisa opsional
    description: string;
}

export default function Home() {
  const [showPdf, setShowPdf] = useState(false); // Tambahkan state showPdf di sini

  const pendidikanData: EducationItem[] = [
    {
      date: "Jun 2022 - Present",
      company: "Indraprasta PGRI University",
      logoUrl: "/unindra.png",
      jurusan: "Informatics Engineering",
      description: "IPK 3.2/4.0",
    },
    {
      date: "Aug 2025 - Oct 2025",
      company: "Enigma Camp",
      logoUrl: "/enigma.png",
      jurusan: "Bootcamp",
      description: "Backend with Golang",
    },
    {
      date: "Jun 2017 - Jun 2020",
      company: "SMK Arridho Depok",
      logoUrl: "/arridho.png",
      jurusan: "Accounting",
      description: "Recording financial transactions, preparing financial reports, cash management, taxation, and simple audits.",
    },
  ];

  const experiences: ExperienceItem[] = [
    {
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      position: "Backend Developer",
      startDate: "Nov 2026",
      description: "Developing banking backend services using Golang.",
    },
    {
      company: "PT PLN Icon Plus",
      logoUrl: "/iconplus.png",
      position: "Backend Developer",
      startDate: "Sep 2025",
      endDate: "Nov 2026",
      description:
        "Developing Listriqu system using Golang.",
    },
    {
      company: "PT Kreanova Pharmaret",
      logoUrl: "/roxy.png",
      position: "Backend Developer",
      startDate: "Dec 2024",
      endDate: "Sep 2025",
      description:
        "Developing roxy ecommerce oms system using Golang.",
    },
    {
      company: "PT Yamaha Musical Products Asia",
      logoUrl: "/yamaha.png",
      position: "Production Operator",
      startDate: "Jun 2023",
      endDate: "Jun 2024",
      description: "Carry out production processes and ensure product quality.",
    },
    {
      company: "PT Yamaha Music Manufacturing Asia",
      logoUrl: "/yamaha.png",
      position: "Production Operator",
      startDate: "Aug 2020",
      endDate: "Feb 2023",
      description:
        "Carry out production processes and ensure product quality.",
    },
  ];

  return (
    <main className="relative flex flex-col min-h-screen bg-paper overflow-x-hidden">
      <Navbar showPdf={showPdf} />

      <section id="home" className="scroll-mt-16">
        <Hero showPdf={showPdf} setShowPdf={setShowPdf} />
      </section>

      <section id="skills" className="scroll-mt-16 section-pad">
        <SkillGrid />
      </section>

      <section id="projects" className="scroll-mt-16 section-pad">
        <Projects />
      </section>

      <section id="workexperience" className="scroll-mt-16 section-pad">
        <WorkExperience experiences={experiences} />
      </section>

      <section id="education" className="scroll-mt-16 section-pad">
        <EducationList education={pendidikanData} />
      </section>

      <section id="certification" className="scroll-mt-16 section-pad">
        <Certifications />
      </section>

      <Footer />
    </main>
  );
}
