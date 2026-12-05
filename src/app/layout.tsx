import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import { site, siteUrl } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // og:image and twitter:image come from app/opengraph-image.tsx automatically.
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    firstName: "Rahman",
    lastName: "Umardi",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  // Set GOOGLE_SITE_VERIFICATION on Vercel to verify the site in Google Search Console.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#E9EDF1",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      url: siteUrl,
      image: `${siteUrl}${site.image}`,
      jobTitle: site.jobTitle,
      description: site.description,
      worksFor: { "@type": "Organization", name: site.employer },
      alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
      knowsAbout: ["Go", "Golang", "PostgreSQL", "Redis", "Kafka", "gRPC", "Docker", "Microservices", "REST APIs"],
      sameAs: site.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${display.variable} ${body.variable}`}>
      <body className="bg-paper text-ink font-sans antialiased">
        <script
          type="application/ld+json"
          // Escape "<" so profile text can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, String.raw`<`) }}
        />
        {children}
        <div id="tooltip-root" />
        <SpeedInsights />
      </body>
    </html>
  );
}
