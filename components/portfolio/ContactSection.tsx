"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Separator } from "@/components/ui/separator";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".contact-title", {
        scrollTrigger: {
          trigger: ".contact-title",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: "power3.out",
      });

      // Contact info items stagger
      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out",
      });

      // Map area
      gsap.from(".contact-map", {
        scrollTrigger: {
          trigger: ".contact-map",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: "power2.out",
      });

      // CTA glitch
      const ctaTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".contact-cta",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
      ctaTimeline
        .from(".contact-cta", { opacity: 0, y: 30, duration: 0.6 })
        .to(".contact-cta", {
          keyframes: [
            { x: -3, duration: 0.05 },
            { x: 3, duration: 0.05 },
            { x: -2, duration: 0.05 },
            { x: 0, duration: 0.05 },
          ],
        });

      // Footer links
      gsap.from(".footer-item", {
        scrollTrigger: {
          trigger: ".footer-section",
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="contact" className="relative">
      {/* Contact area */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 bg-pixel-darker/50">
        <div className="max-w-6xl mx-auto">
          <div className="contact-title mb-16">
            <span className="font-[family-name:var(--font-pixel)] text-[10px] text-pixel-purple">
              {"// 04"}
            </span>
            <h2 className="font-[family-name:var(--font-pixel)] text-xl sm:text-2xl text-pixel-magenta mt-2">
              CONTACT
            </h2>
            <div className="mt-2 h-1 w-24 bg-gradient-to-r from-pixel-magenta to-pixel-green" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div className="contact-grid space-y-6">
              <div className="contact-item">
                <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-cyan/60 block mb-1">
                  {">"} EMAIL
                </span>
                <a
                  href="mailto:hello@couleurjaune.ci"
                  className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-pixel-cyan hover:text-pixel-magenta transition-colors"
                >
                  HELLO@COULEURJAUNE.CI
                </a>
              </div>

              <div className="contact-item">
                <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-cyan/60 block mb-1">
                  {">"} TELEPHONE
                </span>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-foreground/80">
                  +225 07 XX XX XX XX
                </span>
              </div>

              <div className="contact-item">
                <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-cyan/60 block mb-1">
                  {">"} ADRESSE
                </span>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-foreground/80 block">
                  COCODY, ABIDJAN
                </span>
                <span className="font-[family-name:var(--font-pixel)] text-[10px] sm:text-xs text-foreground/80 block">
                  COTE D&apos;IVOIRE
                </span>
              </div>

              <div className="contact-item">
                <span className="font-[family-name:var(--font-pixel)] text-[8px] text-pixel-cyan/60 block mb-2">
                  {">"} RESEAUX
                </span>
                <div className="flex gap-4">
                  {["INSTAGRAM", "TWITTER", "LINKEDIN", "BEHANCE"].map(
                    (social) => (
                      <span
                        key={social}
                        className="font-[family-name:var(--font-pixel)] text-[7px] text-pixel-purple hover:text-pixel-cyan transition-colors cursor-pointer"
                      >
                        [{social.slice(0, 2)}]
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* CTA */}
              <div className="contact-cta mt-8 p-6 pixel-border-magenta bg-pixel-mid/30">
                <p className="font-[family-name:var(--font-pixel)] text-[9px] text-foreground/70 mb-4 leading-relaxed">
                  PRET A DEMARRER VOTRE PROCHAIN PROJET ?
                  <br />
                  ON EN PARLE !
                </p>
                <a
                  href="mailto:hello@couleurjaune.ci"
                  className="inline-block px-6 py-3 bg-pixel-magenta hover:bg-pixel-magenta/80 transition-colors font-[family-name:var(--font-pixel)] text-[10px] text-white"
                >
                  {">"} ENVOYER UN MESSAGE
                </a>
              </div>
            </div>

            {/* Pixel map of Abidjan */}
            <div className="contact-map pixel-border p-2">
              <div className="relative w-full h-80 bg-pixel-mid/40 overflow-hidden">
                <svg
                  viewBox="0 0 300 200"
                  className="w-full h-full pixel-render"
                >
                  {/* Water / lagune */}
                  <rect width="300" height="200" fill="#0d0221" />
                  <rect
                    x="0"
                    y="80"
                    width="300"
                    height="60"
                    fill="#3a86ff"
                    opacity="0.15"
                  />

                  {/* Lagune Ebrie shape */}
                  <path
                    d="M0,90 Q50,70 100,85 Q150,100 200,80 Q250,60 300,90 L300,130 Q250,150 200,135 Q150,120 100,140 Q50,160 0,130 Z"
                    fill="#3a86ff"
                    opacity="0.2"
                  />

                  {/* Land areas - Cocody */}
                  <rect
                    x="140"
                    y="40"
                    width="60"
                    height="35"
                    fill="#7b2ff7"
                    opacity="0.3"
                  />
                  <text
                    x="155"
                    y="60"
                    fontFamily="monospace"
                    fontSize="6"
                    fill="#00f5d4"
                    opacity="0.7"
                  >
                    COCODY
                  </text>

                  {/* Plateau */}
                  <rect
                    x="100"
                    y="50"
                    width="35"
                    height="25"
                    fill="#f72585"
                    opacity="0.25"
                  />
                  <text
                    x="102"
                    y="65"
                    fontFamily="monospace"
                    fontSize="5"
                    fill="#f72585"
                    opacity="0.7"
                  >
                    PLATEAU
                  </text>

                  {/* Yopougon */}
                  <rect
                    x="20"
                    y="45"
                    width="50"
                    height="30"
                    fill="#7b2ff7"
                    opacity="0.2"
                  />
                  <text
                    x="25"
                    y="63"
                    fontFamily="monospace"
                    fontSize="5"
                    fill="#7b2ff7"
                    opacity="0.7"
                  >
                    YOPOUGON
                  </text>

                  {/* Marcory / Treichville */}
                  <rect
                    x="120"
                    y="135"
                    width="50"
                    height="25"
                    fill="#ff6b35"
                    opacity="0.2"
                  />
                  <text
                    x="122"
                    y="150"
                    fontFamily="monospace"
                    fontSize="5"
                    fill="#ff6b35"
                    opacity="0.6"
                  >
                    MARCORY
                  </text>

                  {/* Port Bouet */}
                  <rect
                    x="180"
                    y="145"
                    width="60"
                    height="20"
                    fill="#00f5d4"
                    opacity="0.15"
                  />
                  <text
                    x="185"
                    y="158"
                    fontFamily="monospace"
                    fontSize="5"
                    fill="#00f5d4"
                    opacity="0.5"
                  >
                    PORT-BOUET
                  </text>

                  {/* Blinking location marker - Cocody */}
                  <rect
                    x="165"
                    y="48"
                    width="6"
                    height="6"
                    fill="#f72585"
                    className="animate-pulse"
                  />
                  <rect
                    x="163"
                    y="46"
                    width="10"
                    height="10"
                    fill="none"
                    stroke="#f72585"
                    strokeWidth="1"
                    opacity="0.5"
                    className="animate-ping"
                  />

                  {/* Label */}
                  <text
                    x="150"
                    y="42"
                    fontFamily="monospace"
                    fontSize="5"
                    fill="#f72585"
                  >
                    NOUS SOMMES ICI
                  </text>

                  {/* Grid overlay */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={i * 15}
                      y1="0"
                      x2={i * 15}
                      y2="200"
                      stroke="#7b2ff7"
                      strokeWidth="0.3"
                      opacity="0.15"
                    />
                  ))}
                  {Array.from({ length: 14 }).map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1="0"
                      y1={i * 15}
                      x2="300"
                      y2={i * 15}
                      stroke="#7b2ff7"
                      strokeWidth="0.3"
                      opacity="0.15"
                    />
                  ))}

                  {/* Coordinates */}
                  <text
                    x="10"
                    y="190"
                    fontFamily="monospace"
                    fontSize="6"
                    fill="#00f5d4"
                    opacity="0.4"
                  >
                    5.3600°N, 4.0083°W
                  </text>
                </svg>

                {/* Scanline overlay */}
                <div className="absolute inset-0 scanlines pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-section py-8 px-4 sm:px-6 lg:px-8 border-t-2 border-pixel-purple/20 bg-pixel-darker">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="footer-item">
              <span className="font-[family-name:var(--font-pixel)] text-[8px] text-foreground/40">
                &copy; 2026 COULEUR JAUNE - ABIDJAN, CI
              </span>
            </div>

            <Separator
              orientation="vertical"
              className="hidden sm:block h-4 bg-pixel-purple/30"
            />

            <div className="footer-item flex gap-4">
              {["ACCUEIL", "PROJETS", "CONTACT"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-[family-name:var(--font-pixel)] text-[7px] text-foreground/40 hover:text-pixel-cyan transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            <div className="footer-item">
              <span className="font-[family-name:var(--font-pixel)] text-[7px] text-pixel-purple/40">
                FAIT AVEC {"<3"} ET DES PIXELS
              </span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
