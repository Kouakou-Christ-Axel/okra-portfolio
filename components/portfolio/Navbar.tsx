"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PixelLogo from "./PixelLogo";

gsap.registerPlugin(useGSAP);

const navLinks = [
  { label: "ACCUEIL", href: "#hero" },
  { label: "A PROPOS", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "PROJETS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from(".nav-bar", { y: -80, duration: 0.8, delay: 0.2 })
        .from(".nav-logo", { opacity: 0, x: -30, duration: 0.5 }, "-=0.3")
        .from(
          ".nav-link",
          { opacity: 0, y: -20, stagger: 0.1, duration: 0.4 },
          "-=0.3"
        );
    },
    { scope: navRef }
  );

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      <div className="nav-bar bg-pixel-darker/90 backdrop-blur-sm border-b-2 border-pixel-purple/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#hero" className="nav-logo flex-shrink-0">
              <PixelLogo className="h-8 w-auto" />
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link px-3 py-2 font-[family-name:var(--font-pixel)] text-[10px] text-pixel-cyan/70 hover:text-pixel-cyan transition-colors relative group"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-pixel-magenta">
                    {">"}{" "}
                  </span>
                  {link.label}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden font-[family-name:var(--font-pixel)] text-[10px] text-pixel-cyan p-2 pixel-border"
            >
              {mobileOpen ? "[X]" : "[=]"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t-2 border-pixel-purple/40 bg-pixel-darker/95 backdrop-blur-sm">
            <div className="px-4 py-3 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 font-[family-name:var(--font-pixel)] text-[10px] text-pixel-cyan/70 hover:text-pixel-cyan"
                >
                  {">"} {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
