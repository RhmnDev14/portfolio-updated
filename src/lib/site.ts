// Single source for SEO data: metadata, Open Graph, JSON-LD, sitemap and robots all read from here.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-updated-rahman-umardi.vercel.app").replace(/\/$/, "");

export const site = {
  name: "Rahman Umardi",
  title: "Rahman Umardi — Backend Developer (Golang)",
  description:
    "Rahman Umardi is a backend developer at Bank Rakyat Indonesia building fast, reliable services in Go with PostgreSQL, Redis, Kafka, gRPC and Docker.",
  tagline: "Behind every tap in an app, a backend has to answer fast and never lose data. That's the part I build, mostly in Go.",
  jobTitle: "Backend Developer",
  employer: "PT Bank Rakyat Indonesia (Persero) Tbk",
  alumniOf: "Universitas Indraprasta PGRI",
  locale: "en_US",
  image: "/profile.jpeg",
  sameAs: ["https://www.linkedin.com/in/rahman-umardi-9a750b25b/", "https://github.com/RhmnDev14"],
  keywords: [
    "Rahman Umardi",
    "backend developer",
    "Golang developer",
    "Go developer Indonesia",
    "backend engineer Indonesia",
    "PostgreSQL",
    "Redis",
    "Kafka",
    "gRPC",
    "Docker",
    "microservices",
  ],
};
