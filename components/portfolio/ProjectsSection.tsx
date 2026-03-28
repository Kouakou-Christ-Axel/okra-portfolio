"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    title: "NEON DISTRICT",
    category: "WEB APP",
    desc: "Plateforme e-commerce avec une interface cyberpunk immersive.",
    tech: ["NEXT.JS", "GSAP", "STRIPE"],
    color: "#00f5d4",
    accent: "#7b2ff7",
    pattern: (
      <svg viewBox="0 0 120 80" className="w-full h-full pixel-render">
        <rect width="120" height="80" fill="#0d0221" />
        <rect x="10" y="10" width="40" height="25" fill="#00f5d4" opacity="0.3" />
        <rect x="55" y="10" width="55" height="12" fill="#7b2ff7" opacity="0.4" />
        <rect x="55" y="25" width="30" height="10" fill="#f72585" opacity="0.3" />
        <rect x="10" y="40" width="100" height="8" fill="#00f5d4" opacity="0.15" />
        <rect x="10" y="52" width="80" height="6" fill="#7b2ff7" opacity="0.2" />
        <rect x="10" y="62" width="45" height="10" fill="#f72585" opacity="0.25" />
        <rect x="60" y="62" width="50" height="10" fill="#00f5d4" opacity="0.2" />
      </svg>
    ),
  },
  {
    title: "ABIDJAN BEATS",
    category: "MOBILE APP",
    desc: "Application de streaming musical celebrant la musique ivoirienne.",
    tech: ["REACT NATIVE", "NODE.JS", "AWS"],
    color: "#f72585",
    accent: "#00f5d4",
    pattern: (
      <svg viewBox="0 0 120 80" className="w-full h-full pixel-render">
        <rect width="120" height="80" fill="#0d0221" />
        <circle cx="60" cy="35" r="20" fill="#f72585" opacity="0.3" />
        <circle cx="60" cy="35" r="10" fill="#0d0221" />
        <circle cx="60" cy="35" r="4" fill="#f72585" opacity="0.5" />
        <rect x="20" y="60" width="8" height="15" fill="#00f5d4" opacity="0.5" />
        <rect x="32" y="55" width="8" height="20" fill="#7b2ff7" opacity="0.5" />
        <rect x="44" y="50" width="8" height="25" fill="#f72585" opacity="0.5" />
        <rect x="56" y="45" width="8" height="30" fill="#00f5d4" opacity="0.5" />
        <rect x="68" y="52" width="8" height="23" fill="#7b2ff7" opacity="0.5" />
        <rect x="80" y="58" width="8" height="17" fill="#f72585" opacity="0.5" />
        <rect x="92" y="62" width="8" height="13" fill="#00f5d4" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "COCOA CHAIN",
    category: "BLOCKCHAIN",
    desc: "Tracabilite du cacao ivoirien via la blockchain.",
    tech: ["SOLIDITY", "REACT", "WEB3"],
    color: "#7b2ff7",
    accent: "#ff6b35",
    pattern: (
      <svg viewBox="0 0 120 80" className="w-full h-full pixel-render">
        <rect width="120" height="80" fill="#0d0221" />
        <rect x="20" y="20" width="16" height="16" fill="#7b2ff7" opacity="0.5" rx="0" />
        <rect x="52" y="10" width="16" height="16" fill="#ff6b35" opacity="0.5" />
        <rect x="84" y="20" width="16" height="16" fill="#7b2ff7" opacity="0.5" />
        <rect x="36" y="24" width="16" height="2" fill="#00f5d4" opacity="0.3" />
        <rect x="68" y="20" width="16" height="2" fill="#00f5d4" opacity="0.3" />
        <rect x="36" y="50" width="16" height="16" fill="#ff6b35" opacity="0.4" />
        <rect x="68" y="50" width="16" height="16" fill="#7b2ff7" opacity="0.4" />
        <rect x="52" y="36" width="2" height="14" fill="#00f5d4" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "PIXEL STUDIO",
    category: "BRANDING",
    desc: "Identite visuelle complete pour un studio de jeux indie a Abidjan.",
    tech: ["ILLUSTRATOR", "FIGMA", "MOTION"],
    color: "#ff6b35",
    accent: "#00f5d4",
    pattern: (
      <svg viewBox="0 0 120 80" className="w-full h-full pixel-render">
        <rect width="120" height="80" fill="#0d0221" />
        <rect x="35" y="15" width="50" height="50" fill="none" stroke="#ff6b35" strokeWidth="3" opacity="0.4" />
        <rect x="45" y="25" width="30" height="30" fill="none" stroke="#00f5d4" strokeWidth="2" opacity="0.3" />
        <rect x="55" y="35" width="10" height="10" fill="#ff6b35" opacity="0.5" />
        <rect x="20" y="70" width="80" height="4" fill="#7b2ff7" opacity="0.3" />
      </svg>
    ),
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".projects-title", {
        scrollTrigger: {
          trigger: ".projects-title",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: "power3.out",
      });

      // Each project card with parallax-like effect
      const cards = gsap.utils.toArray<HTMLElement>(".project-card");
      cards.forEach((card, i) => {
        const direction = i % 2 === 0 ? -80 : 80;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: direction,
          rotation: i % 2 === 0 ? -3 : 3,
          duration: 0.9,
          ease: "power3.out",
        });
      });

      // Parallax on project thumbnails
      const thumbs = gsap.utils.toArray<HTMLElement>(".project-thumb");
      thumbs.forEach((thumb) => {
        gsap.to(thumb, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: thumb,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 pixel-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="projects-title mb-16">
          <span className="font-[family-name:var(--font-pixel)] text-[10px] text-pixel-purple">
            {"// 03"}
          </span>
          <h2 className="font-[family-name:var(--font-pixel)] text-xl sm:text-2xl text-pixel-cyan mt-2">
            PROJETS
          </h2>
          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-pixel-cyan to-pixel-purple" />
        </div>

        <div className="space-y-12">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`project-card group grid grid-cols-1 lg:grid-cols-2 gap-6 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Thumbnail */}
              <div
                className={`overflow-hidden pixel-border relative h-48 sm:h-56 lg:h-64 ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
                style={{
                  boxShadow: `4px 0 0 0 ${project.color}, -4px 0 0 0 ${project.color}, 0 4px 0 0 ${project.color}, 0 -4px 0 0 ${project.color}`,
                }}
              >
                <div className="project-thumb absolute inset-0 scale-110 transition-transform duration-500 group-hover:scale-125">
                  {project.pattern}
                </div>
                <div className="absolute inset-0 scanlines pointer-events-none" />
                <div className="absolute top-3 left-3">
                  <span
                    className="font-[family-name:var(--font-pixel)] text-[8px] px-2 py-1"
                    style={{ backgroundColor: project.color, color: "#0d0221" }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className={i % 2 === 1 ? "lg:order-1 lg:text-right" : ""}>
                <h3
                  className="font-[family-name:var(--font-pixel)] text-sm sm:text-base mb-3"
                  style={{ color: project.color }}
                >
                  {project.title}
                </h3>
                <p className="font-[family-name:var(--font-pixel)] text-[9px] sm:text-[10px] leading-relaxed text-foreground/70 mb-4">
                  {project.desc}
                </p>
                <div
                  className={`flex flex-wrap gap-2 ${
                    i % 2 === 1 ? "lg:justify-end" : ""
                  }`}
                >
                  {project.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="outline"
                      className="font-[family-name:var(--font-pixel)] text-[7px] border-white/20 text-foreground/50 px-2 py-1"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className={`mt-4 ${i % 2 === 1 ? "lg:text-right" : ""}`}>
                  <span
                    className="font-[family-name:var(--font-pixel)] text-[9px] cursor-pointer hover:underline"
                    style={{ color: project.color }}
                  >
                    {">"} VOIR LE PROJET
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
