import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";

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

export const metadata = {
  title: "Rahman Umardi — Backend Developer",
  description: "Portfolio of Rahman Umardi, a backend developer building systems with Golang, PostgreSQL, Redis and Docker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${display.variable} ${body.variable}`}>
      <body className="bg-paper text-ink font-sans antialiased">
        {children}
        <div id="tooltip-root" />
        <SpeedInsights />
      </body>
    </html>
  );
}
