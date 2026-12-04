"use client";

import React from "react";
import { SectionHeader } from "./SectionParts";
import Timeline from "./Timeline";

type EducationItem = {
  company: string;
  logoUrl?: string;
  jurusan?: string;
  date: string;
  description?: string;
};

const EducationList: React.FC<Readonly<{ education: EducationItem[] }>> = ({ education }) => (
  <div className="wrap">
    <SectionHeader title="Education" note="Formal study, plus the bootcamp that turned Go into my daily language." />
    <Timeline
      items={education.map((e) => ({
        key: e.company,
        period: e.date,
        title: e.jurusan ?? e.company,
        org: e.company,
        logoUrl: e.logoUrl,
        description: e.description,
      }))}
    />
  </div>
);

export default EducationList;
