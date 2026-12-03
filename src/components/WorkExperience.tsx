"use client";

import React from "react";
import Image from "next/image";
import { useCanScroll, SectionHeader, ScrollHint } from "./SectionParts";

type Experience = {
  company: string;
  logoUrl?: string;
  position: string;
  startDate: string;
  endDate?: string;
  description?: string;
};

type ExperienceListProps = {
  experiences: Experience[];
};

const ExperienceList: React.FC<Readonly<ExperienceListProps>> = ({ experiences }) => {
  const [scrollRef, canScroll] = useCanScroll();

  return (
    <section className="flex justify-center w-full py-10 px-4">
      <div className="w-full max-w-5xl mx-auto">
        <SectionHeader title="Work Experience" />

        {/* Scrollable or centered cards */}
        <div
          ref={scrollRef}
          className={`
            flex gap-6 py-8 px-6
            ${canScroll ? "overflow-x-auto justify-start" : "justify-center"}
            snap-x snap-mandatory scroll-smooth
            scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100
          `}
          style={{ scrollBehavior: "smooth" }}
        >
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.startDate}`}
              className="
                flex-shrink-0 w-[260px] sm:w-[280px] md:w-[320px] h-[360px]
                snap-center flex flex-col justify-center items-center text-center
                bg-white border border-gray-100 rounded-2xl
                shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300
              "
            >
              {exp.logoUrl && (
                <Image
                  src={exp.logoUrl}
                  alt={`${exp.company} logo`}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-contain mb-4 rounded-md"
                />
              )}
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1">
                {exp.position}
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                {exp.startDate} - {exp.endDate || "Now"}
              </p>
              <p className="text-gray-700 font-medium text-base mb-3">
                {exp.company}
              </p>
              {exp.description && (
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-4 px-2">
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        {canScroll && <ScrollHint>Swipe to view more experiences</ScrollHint>}
      </div>
    </section>
  );
};

export default ExperienceList;
