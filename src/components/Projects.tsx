"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";
import { SectionHeader } from "./SectionParts";

type TechOrIntegration = {
  src: string;
  name: string;
};

type Project = {
  title: string;
  description?: string;
  image: string;
  tech?: TechOrIntegration[];
  integration?: TechOrIntegration[];
  repo?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Listriqu",
    description:
      "Listriqu is a digital platform built to help PLN technicians efficiently manage and process customer service orders from PLN Mobile.",
    integration: [{ src: "/doku.png", name: "Doku" }],
    image: "/listriqu.png",
    tech: [
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/go/go-original.svg", name: "Golang" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/flutter/flutter-original.svg", name: "Flutter" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/postgresql/postgresql-original.svg", name: "PostgreSQL" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/redis/redis-original.svg", name: "Redis" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/mongodb/mongodb-original.svg", name: "MongoDB" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/firebase/firebase-original.svg", name: "Firebase" },
      { src: "/minio.png", name: "MinIO" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/docker/docker-original.svg", name: "Docker" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/rabbitmq/rabbitmq-original.svg", name: "RabbitMQ" },
    ],
  },
  {
    title: "OMS (Order Management System)",
    description:
      "Order Management System facilitates and automates customer order processes. It provides a centralized platform to manage order entry, inventory, shipping, and fulfillment.",
    integration: [
      { src: "/xendit.png", name: "Xendit" },
      { src: "/biteship.png", name: "Biteship" },
      { src: "/blibli.png", name: "Blibli Seller" },
    ],
    image: "/cms.png",
    tech: [
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/go/go-original.svg", name: "Golang" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/nextjs/nextjs-original.svg", name: "Next.js" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/postgresql/postgresql-original.svg", name: "PostgreSQL" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/redis/redis-original.svg", name: "Redis" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/firebase/firebase-original.svg", name: "Firebase" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/amazonwebservices/amazonwebservices-original.svg", name: "AWS" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/docker/docker-original.svg", name: "Docker" },
    ],
  },
  {
    title: "Inventory Management System",
    description:
      "A desktop app designed to help businesses efficiently manage and track their inventory. It provides tools to monitor incoming and outgoing stock items.",
    image: "/inventory.png",
    tech: [
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/java/java-original.svg", name: "Java" },
      { src: "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/netbeans/netbeans-original.svg", name: "Netbeans" },
    ],
  },
];

const chips = (label: string, items?: TechOrIntegration[]) =>
  items?.length ? (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-full text-sm text-slate sm:w-24">{label}</span>
      {items.map((item) => (
        <span key={item.name} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-sm">
          <Image src={item.src} alt="" width={16} height={16} unoptimized className="size-4 object-contain" />
          {item.name}
        </span>
      ))}
    </div>
  ) : null;

export default function ProjectsSection() {
  return (
    <div className="wrap">
      <SectionHeader title="Projects" note="Systems I have built or worked on, from mobile field-service to e-commerce order flows." />
      <ol className="space-y-6">
        {projects.map((project) => (
          <li key={project.title} className="grid overflow-hidden rounded-3xl bg-sheet ring-1 ring-rule lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] bg-ink">
              <Image src={project.image} alt={project.title + " screenshot"} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 p-[clamp(1.25rem,4vw,2.5rem)]">
              <h3 className="font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-extrabold tracking-[-0.02em] leading-tight">{project.title}</h3>
              <p className="max-w-[60ch] text-ink/80 leading-relaxed">{project.description}</p>
              <div className="mt-auto space-y-3">
                {chips("Integrations", project.integration)}
                {chips("Built with", project.tech)}
              </div>
              {(project.repo || project.demo) && (
                <div className="flex gap-5 text-sm font-semibold">
                  {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gopher-deep"><FaGithub /> Source code</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gopher-deep"><FaExternalLinkAlt /> Live site</a>}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
