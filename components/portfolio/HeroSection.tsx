"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.8,
      });

      // Boot sequence
      tl.from(".boot-line", {
        opacity: 0,
        x: -20,
        stagger: 0.15,
        duration: 0.4,
      })
        // Main title reveal
        .from(
          ".hero-title-line",
          {
            opacity: 0,
            y: 60,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.2"
        )
        // Glitch burst
        .to(".hero-title", {
          keyframes: [
            { x: -5, duration: 0.05 },
            { x: 5, duration: 0.05 },
            { x: -3, duration: 0.05 },
            { x: 3, duration: 0.05 },
            { x: 0, duration: 0.05 },
          ],
        })
        // Subtitle
        .from(
          ".hero-subtitle",
          { opacity: 0, y: 30, duration: 0.6 },
          "-=0.1"
        )
        // Location tag
        .from(".hero-location", {
          opacity: 0,
          scale: 0.8,
          duration: 0.5,
          ease: "back.out(1.7)",
        })
        // CTA buttons
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 20,
            stagger: 0.15,
            duration: 0.5,
          },
          "-=0.2"
        )
        // Decorative elements
        .from(
          ".hero-deco",
          {
            opacity: 0,
            scale: 0,
            stagger: 0.1,
            duration: 0.4,
            ease: "back.out(2)",
          },
          "-=0.3"
        );

      // Continuous floating animation for decorations
      gsap.to(".hero-deco", {
        y: "random(-15, 15)",
        rotation: "random(-10, 10)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.3, from: "random" },
      });

      // Blinking underscore
      gsap.to(".hero-cursor", {
        autoAlpha: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pixel-grid"
    >
      {/* Scanline overlay */}
      <div className="scanlines absolute inset-0 pointer-events-none" />

      {/* Pixel decorations */}
      <div className="hero-deco absolute top-20 left-10 w-6 h-6 bg-pixel-cyan opacity-40 pixel-render" />
      <div className="hero-deco absolute top-40 right-20 w-4 h-4 bg-pixel-magenta opacity-50 pixel-render" />
      <div className="hero-deco absolute bottom-32 left-20 w-8 h-8 bg-pixel-purple opacity-30 pixel-render" />
      <div className="hero-deco absolute bottom-20 right-10 w-5 h-5 bg-pixel-blue opacity-40 pixel-render" />
      <div className="hero-deco absolute top-60 left-1/3 w-3 h-3 bg-pixel-orange opacity-50 pixel-render" />

      <div className="relative z-10 text-center px-4 max-w-5xl">
        {/* Boot sequence */}
        <div className="mb-8 text-left max-w-md mx-auto sm:max-w-lg">
          <p className="boot-line font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-pixel-purple/60 mb-1">
            {">"} SYSTEM BOOT...
          </p>
          <p className="boot-line font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-pixel-cyan/60 mb-1">
            {">"} LOADING COULEUR_JAUNE.EXE
          </p>
          <p className="boot-line font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-pixel-green/60 mb-1">
            {">"} STATUS: READY_
          </p>
        </div>

        {/* Main title */}
        <div className="hero-title">
          <h1 className="font-[family-name:var(--font-pixel)] leading-relaxed">
            <span className="hero-title-line block text-3xl sm:text-5xl md:text-6xl text-pixel-cyan glitch-text">
              COULEUR
            </span>
            <span className="hero-title-line block text-3xl sm:text-5xl md:text-6xl text-pixel-magenta mt-2">
              JAUNE
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="hero-subtitle font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-foreground/70 mt-8 leading-relaxed max-w-lg mx-auto">
          STUDIO CREATIF DIGITAL
          <span className="hero-cursor text-pixel-cyan ml-1">_</span>
        </p>

        {/* Location */}
        <div className="hero-location mt-6 inline-flex items-center gap-2 px-4 py-2 pixel-border-cyan">
          <span className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-pixel-cyan">
            {"["}
          </span>
          <span className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-foreground/80">
            ABIDJAN, COTE D&apos;IVOIRE
          </span>
          <span className="font-[family-name:var(--font-pixel)] text-[8px] sm:text-[10px] text-pixel-cyan">
            {"]"}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="hero-cta inline-block px-6 py-3 bg-pixel-purple hover:bg-pixel-purple-dark transition-colors font-[family-name:var(--font-pixel)] text-[10px] text-white pixel-border"
          >
            {">"} VOIR PROJETS
          </a>
          <a
            href="#contact"
            className="hero-cta inline-block px-6 py-3 bg-transparent border-2 border-pixel-cyan hover:bg-pixel-cyan/10 transition-colors font-[family-name:var(--font-pixel)] text-[10px] text-pixel-cyan"
          >
            {">"} CONTACT
          </a>
        </div>

        {/* HP Bar decoration */}
        <div className="mt-12 max-w-xs mx-auto">
          <div className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-green">
              CREATIVITE
            </span>
            <div className="flex-1 h-3 bg-pixel-darker border border-pixel-green/40 p-[2px]">
              <div className="h-full bg-pixel-green w-[95%]" />
            </div>
            <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-green">
              95%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
