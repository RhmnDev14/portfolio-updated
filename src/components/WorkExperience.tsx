"use client";

import React from "react";
import { SectionHeader } from "./SectionParts";
import Timeline from "./Timeline";

type Experience = {
  company: string;
  logoUrl?: string;
  position: string;
  startDate: string;
  endDate?: string;
  description?: string;
};

const ExperienceList: React.FC<Readonly<{ experiences: Experience[] }>> = ({ experiences }) => (
  <div className="wrap">
    <SectionHeader title="Experience" note="From the production floor at Yamaha to backend engineering, newest first." />
    <Timeline
      items={experiences.map((e) => ({
        key: `${e.company}-${e.startDate}`,
        period: `${e.startDate} – ${e.endDate ?? "now"}`,
        current: !e.endDate,
        title: e.position,
        org: e.company,
        logoUrl: e.logoUrl,
        description: e.description,
      }))}
    />
  </div>
);

export default ExperienceList;
