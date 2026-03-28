"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function PixelPlanet() {
  return (
    <g className="hero-planet">
      {/* Planet surface */}
      <rect x="60" y="340" width="200" height="40" fill="#1a0a3e" rx="0" />
      <rect x="70" y="340" width="180" height="6" fill="#7b2ff7" opacity="0.4" />
      {/* Craters */}
      <rect x="90" y="348" width="12" height="6" fill="#0d0221" opacity="0.5" />
      <rect x="140" y="350" width="16" height="8" fill="#0d0221" opacity="0.4" />
      <rect x="200" y="346" width="10" height="5" fill="#0d0221" opacity="0.5" />
      {/* Surface details */}
      <rect x="110" y="344" width="6" height="3" fill="#7b2ff7" opacity="0.25" />
      <rect x="170" y="342" width="8" height="4" fill="#7b2ff7" opacity="0.2" />
      <rect x="220" y="346" width="4" height="4" fill="#f72585" opacity="0.15" />
      {/* Glow under planet */}
      <rect x="80" y="360" width="160" height="4" fill="#7b2ff7" opacity="0.1" />
      <rect x="100" y="364" width="120" height="3" fill="#7b2ff7" opacity="0.05" />
    </g>
  );
}

function PixelSpaceship() {
  return (
    <g className="hero-ship">
      {/* Main body */}
      <rect x="-12" y="-20" width="24" height="28" fill="#e0d6ff" />
      <rect x="-8" y="-24" width="16" height="6" fill="#00f5d4" />
      {/* Cockpit window */}
      <rect x="-6" y="-18" width="12" height="6" fill="#00f5d4" opacity="0.8" />
      <rect x="-4" y="-16" width="8" height="3" fill="#0d0221" />
      {/* Wings */}
      <rect x="-24" y="-4" width="14" height="8" fill="#7b2ff7" />
      <rect x="10" y="-4" width="14" height="8" fill="#7b2ff7" />
      {/* Wing tips */}
      <rect x="-28" y="-2" width="6" height="4" fill="#f72585" />
      <rect x="22" y="-2" width="6" height="4" fill="#f72585" />
      {/* Engine nozzles */}
      <rect x="-10" y="8" width="6" height="6" fill="#5a1db8" />
      <rect x="4" y="8" width="6" height="6" fill="#5a1db8" />
      {/* Thruster flames (animated separately) */}
      <g className="ship-flames">
        <rect x="-9" y="14" width="4" height="8" fill="#ff6b35" opacity="0.9" />
        <rect x="-8" y="22" width="2" height="4" fill="#f72585" opacity="0.7" />
        <rect x="5" y="14" width="4" height="8" fill="#ff6b35" opacity="0.9" />
        <rect x="6" y="22" width="2" height="4" fill="#f72585" opacity="0.7" />
      </g>
      {/* Detail lines */}
      <rect x="-10" y="-8" width="20" height="2" fill="#7b2ff7" opacity="0.4" />
      <rect x="-6" y="2" width="12" height="2" fill="#00f5d4" opacity="0.3" />
    </g>
  );
}

function PixelStars() {
  const stars = [
    { x: 20, y: 30, s: 2 }, { x: 80, y: 60, s: 3 }, { x: 150, y: 20, s: 2 },
    { x: 220, y: 80, s: 2 }, { x: 280, y: 40, s: 3 }, { x: 50, y: 120, s: 2 },
    { x: 130, y: 150, s: 2 }, { x: 250, y: 130, s: 3 }, { x: 300, y: 90, s: 2 },
    { x: 40, y: 200, s: 2 }, { x: 180, y: 180, s: 3 }, { x: 260, y: 220, s: 2 },
    { x: 100, y: 250, s: 2 }, { x: 200, y: 270, s: 2 }, { x: 310, y: 170, s: 3 },
    { x: 15, y: 290, s: 2 }, { x: 170, y: 310, s: 2 }, { x: 290, y: 300, s: 3 },
  ];
  return (
    <g>
      {stars.map((star, i) => (
        <rect
          key={i}
          className="hero-star"
          x={star.x}
          y={star.y}
          width={star.s}
          height={star.s}
          fill={i % 3 === 0 ? "#00f5d4" : i % 3 === 1 ? "#f72585" : "#e0d6ff"}
          opacity={0.4 + (i % 4) * 0.15}
        />
      ))}
    </g>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // ========== SPACESHIP LANDING + DEPARTURE TIMELINE ==========
      const shipTl = gsap.timeline({ repeat: -1, delay: 1.5 });

      // -- ARRIVAL: diagonal descent with slight wobble, slowing down --
      shipTl
        // Start off-screen top-right, rotated, moving fast
        .set(".hero-ship", { x: 300, y: -60, rotation: -25, scale: 0.4, opacity: 0 })
        .set(".ship-flames", { scaleY: 1.8, transformOrigin: "center top" })
        // Fade in and sweep across the sky in a curve
        .to(".hero-ship", {
          x: 220, y: 80, rotation: -15, scale: 0.6, opacity: 1,
          duration: 1.2, ease: "power2.out",
        })
        // Mid-descent: correct course toward landing zone, ship straightens
        .to(".hero-ship", {
          x: 160, y: 200, rotation: -5, scale: 0.8,
          duration: 1.0, ease: "sine.inOut",
        })
        // Flames grow brighter for braking
        .to(".ship-flames", {
          scaleY: 2.5, opacity: 1, duration: 0.4, ease: "power1.in",
        }, "<")
        // Final approach: slow vertical descent, ship levels out
        .to(".hero-ship", {
          x: 160, y: 310, rotation: 0, scale: 1,
          duration: 1.4, ease: "power3.out",
        })
        // Gentle bounce on "landing"
        .to(".hero-ship", {
          y: 305, duration: 0.15, ease: "power2.out",
        })
        .to(".hero-ship", {
          y: 312, duration: 0.2, ease: "bounce.out",
        })
        // Flames die down after landing
        .to(".ship-flames", {
          scaleY: 0.3, opacity: 0.3, duration: 0.5, ease: "power2.out",
        }, "<")

        // -- IDLE ON PLANET: 2 seconds --
        // Small engine hum vibration
        .to(".hero-ship", {
          x: "+=1", duration: 0.1, repeat: 19, yoyo: true, ease: "none",
        })
        // Flames flicker while idle
        .to(".ship-flames", {
          scaleY: 0.6, opacity: 0.5, duration: 0.2,
          repeat: 9, yoyo: true, ease: "steps(2)",
        }, "<")

        // -- DEPARTURE: vertical blast-off then spiral out left --
        // Flames ignite full power
        .to(".ship-flames", {
          scaleY: 3, opacity: 1, duration: 0.3, ease: "power3.in",
        })
        // Shake before liftoff
        .to(".hero-ship", {
          x: "+=3", duration: 0.05, repeat: 7, yoyo: true, ease: "none",
        })
        // Blast off vertically first
        .to(".hero-ship", {
          y: 180, duration: 0.5, ease: "power2.in",
        })
        // Then arc out to the left with rotation (spiral exit)
        .to(".hero-ship", {
          x: -80, y: 40, rotation: 30, scale: 0.7,
          duration: 1.0, ease: "power3.in",
        })
        // Spin away and shrink off-screen top-left
        .to(".hero-ship", {
          x: -120, y: -80, rotation: 180, scale: 0.2, opacity: 0,
          duration: 0.8, ease: "power4.in",
        })
        // Flames trail off
        .to(".ship-flames", {
          scaleY: 4, opacity: 0, duration: 0.6, ease: "power2.in",
        }, "<")

        // Pause before loop restarts
        .set({}, {}, "+=1.5");

      // Stars twinkle
      gsap.to(".hero-star", {
        opacity: "random(0.1, 0.8)",
        duration: "random(0.5, 1.5)",
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
        stagger: { each: 0.15, from: "random" },
      });

      // ========== EXISTING UI ANIMATIONS ==========
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.8,
      });

      tl.from(".boot-line", {
        opacity: 0,
        x: -20,
        stagger: 0.15,
        duration: 0.4,
      })
        .from(
          ".hero-title-line",
          { opacity: 0, y: 60, stagger: 0.2, duration: 0.8 },
          "-=0.2"
        )
        .to(".hero-title", {
          keyframes: [
            { x: -5, duration: 0.05 },
            { x: 5, duration: 0.05 },
            { x: -3, duration: 0.05 },
            { x: 3, duration: 0.05 },
            { x: 0, duration: 0.05 },
          ],
        })
        .from(
          ".hero-subtitle",
          { opacity: 0, y: 30, duration: 0.6 },
          "-=0.1"
        )
        .from(".hero-location", {
          opacity: 0,
          scale: 0.8,
          duration: 0.5,
          ease: "back.out(1.7)",
        })
        .from(
          ".hero-cta",
          { opacity: 0, y: 20, stagger: 0.15, duration: 0.5 },
          "-=0.2"
        )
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

      gsap.to(".hero-deco", {
        y: "random(-15, 15)",
        rotation: "random(-10, 10)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.3, from: "random" },
      });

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
      {/* ===== Background scene: spaceship + planet ===== */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-end justify-center">
        <svg
          viewBox="0 0 320 380"
          className="w-full max-w-2xl h-auto pixel-render opacity-50 mb-0"
          preserveAspectRatio="xMidYMax meet"
        >
          <PixelStars />
          <PixelPlanet />
          <PixelSpaceship />
        </svg>
      </div>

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
