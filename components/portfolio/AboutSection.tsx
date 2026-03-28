"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stats = [
  { label: "EXP", value: "LVL 99", color: "text-pixel-cyan" },
  { label: "PROJETS", value: "50+", color: "text-pixel-magenta" },
  { label: "CLIENTS", value: "30+", color: "text-pixel-purple" },
  { label: "ANNEES", value: "5+", color: "text-pixel-green" },
];

const skills = [
  "DESIGN UI/UX",
  "REACT / NEXT.JS",
  "ANIMATION",
  "BRANDING",
  "MOTION DESIGN",
  "ILLUSTRATION",
  "TAILWIND CSS",
  "TYPESCRIPT",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Section title animation
      gsap.from(".about-title", {
        scrollTrigger: {
          trigger: ".about-title",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: "power3.out",
      });

      // Character sprite area
      gsap.from(".about-avatar", {
        scrollTrigger: {
          trigger: ".about-avatar",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        scale: 0,
        rotation: -180,
        duration: 1,
        ease: "back.out(1.7)",
      });

      // Stats counter animation
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out",
      });

      // Description lines
      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: ".about-text-container",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.6,
        ease: "power2.out",
      });

      // Skills badges pop in
      gsap.from(".skill-badge", {
        scrollTrigger: {
          trigger: ".skills-container",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        scale: 0.5,
        stagger: { each: 0.08, from: "random" },
        duration: 0.5,
        ease: "back.out(2)",
      });

      // HP bars fill animation
      gsap.from(".hp-fill", {
        scrollTrigger: {
          trigger: ".hp-bars",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        scaleX: 0,
        transformOrigin: "left center",
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 pixel-grid"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="about-title mb-16">
          <span className="font-[family-name:var(--font-pixel)] text-[10px] text-pixel-purple">
            {"// 01"}
          </span>
          <h2 className="font-[family-name:var(--font-pixel)] text-xl sm:text-2xl text-pixel-cyan mt-2">
            A PROPOS
          </h2>
          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-pixel-cyan to-pixel-magenta" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: avatar + stats */}
          <div>
            {/* Pixel art character */}
            <div className="about-avatar w-48 h-48 mx-auto lg:mx-0 mb-8 pixel-border relative bg-pixel-mid p-4">
              <div className="w-full h-full flex items-center justify-center relative">
                {/* Pixel art face */}
                <svg
                  viewBox="0 0 32 32"
                  className="w-full h-full pixel-render"
                >
                  {/* Hair */}
                  <rect x="8" y="2" width="16" height="4" fill="#7b2ff7" />
                  <rect x="6" y="4" width="4" height="4" fill="#7b2ff7" />
                  <rect x="22" y="4" width="4" height="4" fill="#7b2ff7" />
                  <rect x="6" y="6" width="20" height="4" fill="#7b2ff7" />
                  {/* Face */}
                  <rect x="8" y="8" width="16" height="12" fill="#c68642" />
                  <rect x="6" y="10" width="4" height="6" fill="#c68642" />
                  <rect x="22" y="10" width="4" height="6" fill="#c68642" />
                  {/* Eyes */}
                  <rect x="11" y="12" width="3" height="3" fill="#ffffff" />
                  <rect x="18" y="12" width="3" height="3" fill="#ffffff" />
                  <rect x="12" y="13" width="2" height="2" fill="#0d0221" />
                  <rect x="19" y="13" width="2" height="2" fill="#0d0221" />
                  {/* Smile */}
                  <rect x="13" y="17" width="6" height="1" fill="#0d0221" />
                  <rect x="12" y="16" width="1" height="1" fill="#0d0221" />
                  <rect x="19" y="16" width="1" height="1" fill="#0d0221" />
                  {/* Headband */}
                  <rect x="6" y="9" width="20" height="2" fill="#00f5d4" />
                  {/* Body */}
                  <rect x="10" y="20" width="12" height="6" fill="#f72585" />
                  <rect x="8" y="22" width="4" height="6" fill="#c68642" />
                  <rect x="20" y="22" width="4" height="6" fill="#c68642" />
                  {/* Shirt detail */}
                  <rect x="14" y="21" width="4" height="2" fill="#00f5d4" />
                  {/* Legs */}
                  <rect x="11" y="26" width="4" height="4" fill="#1a0a3e" />
                  <rect x="17" y="26" width="4" height="4" fill="#1a0a3e" />
                  {/* Shoes */}
                  <rect x="10" y="29" width="5" height="2" fill="#7b2ff7" />
                  <rect x="17" y="29" width="5" height="2" fill="#7b2ff7" />
                </svg>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-pixel-dark px-3 py-1">
                <span className="font-[family-name:var(--font-pixel)] text-[7px] text-pixel-cyan">
                  PLAYER_ONE
                </span>
              </div>
            </div>

            {/* Stats grid */}
            <div className="stats-grid grid grid-cols-2 gap-3 mt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-item bg-pixel-mid/60 p-3 pixel-border text-center"
                >
                  <span className="font-[family-name:var(--font-pixel)] text-[8px] text-foreground/50 block">
                    {stat.label}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-pixel)] text-sm ${stat.color} block mt-1`}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: text + skills */}
          <div>
            <div className="about-text-container space-y-4">
              <p className="about-text font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs leading-relaxed text-foreground/80">
                {">"} Salut ! Nous sommes COULEUR JAUNE, un studio
                cr&eacute;atif bas&eacute; au coeur d&apos;Abidjan.
              </p>
              <p className="about-text font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs leading-relaxed text-foreground/80">
                {">"} On fusionne design, code et animation pour cr&eacute;er
                des exp&eacute;riences web uniques.
              </p>
              <p className="about-text font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs leading-relaxed text-foreground/80">
                {">"} Notre passion : transformer chaque projet en une aventure
                visuelle inoubliable.
              </p>
            </div>

            {/* Skills */}
            <div className="skills-container mt-8">
              <span className="font-[family-name:var(--font-pixel)] text-[9px] text-pixel-magenta block mb-4">
                {"// COMPETENCES"}
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="skill-badge font-[family-name:var(--font-pixel)] text-[7px] sm:text-[8px] border-pixel-purple/50 text-pixel-cyan hover:bg-pixel-purple/20 px-3 py-1.5 cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* HP Bars */}
            <div className="hp-bars mt-8 space-y-3">
              {[
                { name: "DESIGN", pct: 92, color: "bg-pixel-cyan" },
                { name: "CODE", pct: 88, color: "bg-pixel-purple" },
                { name: "ANIMATION", pct: 95, color: "bg-pixel-magenta" },
                { name: "STRATEGIE", pct: 80, color: "bg-pixel-green" },
              ].map((bar) => (
                <div key={bar.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-[family-name:var(--font-pixel)] text-[7px] text-foreground/60">
                      {bar.name}
                    </span>
                    <span className="font-[family-name:var(--font-pixel)] text-[7px] text-foreground/40">
                      {bar.pct}/100
                    </span>
                  </div>
                  <div className="h-3 bg-pixel-darker border border-white/10 p-[2px]">
                    <div
                      className={`hp-fill h-full ${bar.color}`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
