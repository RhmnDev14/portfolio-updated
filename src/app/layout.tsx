import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
    <html lang="en" className="light">
      <body className="bg-white text-gray-900">
        {children}
        <div id="tooltip-root" />
        <SpeedInsights />
        </body>
    </html>
  );
}
