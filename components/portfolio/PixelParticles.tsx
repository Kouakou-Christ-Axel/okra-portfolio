"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function PixelParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const particles = gsap.utils.toArray<HTMLElement>(".pixel-particle");
      particles.forEach((p, i) => {
        gsap.to(p, {
          y: `random(-100, 100)`,
          x: `random(-50, 50)`,
          rotation: `random(-180, 180)`,
          duration: `random(3, 6)`,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
        gsap.to(p, {
          autoAlpha: gsap.utils.random(0.2, 0.8),
          duration: `random(1, 3)`,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      });
    },
    { scope: containerRef }
  );

  const colors = ["#7b2ff7", "#00f5d4", "#f72585", "#3a86ff", "#ff6b35"];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="pixel-particle absolute pixel-render"
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            backgroundColor: colors[i % colors.length],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
}
