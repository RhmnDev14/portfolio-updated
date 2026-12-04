"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#workexperience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certification", label: "Certificates" },
];

export default function Navbar({ showPdf }: Readonly<{ showPdf: boolean }>) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const pathname = usePathname();

  if (showPdf || pathname.includes("/cv/preview")) return null;

  return (
    <nav className="fixed top-0 inset-x-0 z-[100] bg-paper/85 backdrop-blur-md border-b border-rule">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="#home" onClick={closeMenu} className="font-display text-lg font-extrabold tracking-tight">
          rahman<span className="text-gopher-deep">.go</span>
        </Link>

        <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-2.5 lg:px-3 py-2 text-sm font-medium text-ink/75 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      <div className={cn("md:hidden overflow-hidden transition-[max-height] duration-300", isMenuOpen ? "max-h-96" : "max-h-0")}>
        <div className="flex flex-col px-4 pb-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-t border-rule py-3 font-display text-xl font-bold"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
