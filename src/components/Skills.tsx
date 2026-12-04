"use client";

import React from "react";
import Image from "next/image";
import { SectionHeader } from "./SectionParts";

const icon = (name: string) => `https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/${name}/${name}-original.svg`;

type Skill = { name: string; src: string };

// Grouped by where each tool sits in a backend system.
const groups: { title: string; note: string; skills: Skill[] }[] = [
  {
    title: "Languages & frameworks",
    note: "Where the business logic lives.",
    skills: [
      { name: "Go", src: icon("go") },
      { name: "Gin", src: "/gin.png" },
      { name: "Fiber", src: icon("fiber") },
      { name: "Java", src: icon("java") },
    ],
  },
  {
    title: "Data",
    note: "Storage, caching and documents.",
    skills: [
      { name: "PostgreSQL", src: icon("postgresql") },
      { name: "MySQL", src: icon("mysql") },
      { name: "SQL Server", src: icon("microsoftsqlserver") },
      { name: "Redis", src: icon("redis") },
      { name: "MongoDB", src: icon("mongodb") },
      { name: "MinIO", src: "/minio.png" },
    ],
  },
  {
    title: "Messaging & APIs",
    note: "How services talk to each other.",
    skills: [
      { name: "gRPC", src: "/grpc.png" },
      { name: "RabbitMQ", src: icon("rabbitmq") },
      { name: "REST", src: "https://cdn.jsdelivr.net/npm/@tabler/icons@3.34.1/icons/outline/api.svg" },
      { name: "Firebase", src: icon("firebase") },
    ],
  },
  {
    title: "Ops",
    note: "Shipping it and watching it run.",
    skills: [
      { name: "Docker", src: icon("docker") },
      { name: "Linux", src: icon("linux") },
      { name: "Git", src: icon("git") },
      { name: "Grafana", src: icon("grafana") },
      { name: "GitLab CI/CD", src: icon("gitlab") },
      { name: "GitHub Actions", src: icon("githubactions") },
    ],
  },
  {
    title: "AI tools",
    note: "Coding assistants in my daily workflow.",
    skills: [
      { name: "Claude Code", src: icon("claude") },
      { name: "Antigravity", src: icon("antigravity") },
      // Not in devicon; same CDN, from the LobeHub icon set.
      { name: "OpenClaw", src: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/openclaw-color.svg" },
    ],
  },
];

export const SkillGrid: React.FC = () => (
  <div className="wrap">
    <SectionHeader title="Skills" note="The tools I reach for, grouped by the layer of the system they belong to." />
    <div className="grid gap-x-12 xl:grid-cols-2">
      {groups.map((g) => (
        <div key={g.title} className="border-b border-rule py-6 grid gap-4 sm:grid-cols-[minmax(9rem,13rem)_1fr]">
          <div>
            <h3 className="font-display text-xl font-bold leading-tight">{g.title}</h3>
            <p className="mt-1 text-sm text-slate">{g.note}</p>
          </div>
          <ul className="flex flex-wrap gap-2 content-start">
            {g.skills.map((s) => (
              <li
                key={s.name}
                className="inline-flex items-center gap-2 rounded-full bg-sheet py-1.5 pl-1.5 pr-3.5 text-sm font-medium ring-1 ring-rule"
              >
                <span className="grid size-7 place-items-center rounded-full bg-white">
                  <Image src={s.src} alt="" width={18} height={18} unoptimized={s.src.startsWith("http")} className="size-[18px] object-contain" />
                </span>
                {s.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);
