"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="2" y="1" width="12" height="10" fill="#7b2ff7" />
        <rect x="3" y="2" width="10" height="8" fill="#0d0221" />
        <rect x="4" y="3" width="3" height="3" fill="#00f5d4" />
        <rect x="8" y="3" width="4" height="2" fill="#f72585" />
        <rect x="4" y="7" width="8" height="2" fill="#7b2ff7" opacity="0.5" />
        <rect x="5" y="11" width="6" height="1" fill="#7b2ff7" />
        <rect x="4" y="12" width="8" height="1" fill="#7b2ff7" />
      </svg>
    ),
    title: "WEB DESIGN",
    desc: "Interfaces pixel-perfect avec une touche retro-futuriste unique.",
    features: ["UI/UX Design", "Prototypage", "Design System"],
    color: "pixel-cyan",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="1" y="2" width="2" height="2" fill="#00f5d4" />
        <rect x="4" y="2" width="8" height="1" fill="#f72585" />
        <rect x="3" y="4" width="2" height="2" fill="#00f5d4" />
        <rect x="6" y="4" width="6" height="1" fill="#7b2ff7" />
        <rect x="5" y="6" width="2" height="2" fill="#00f5d4" />
        <rect x="8" y="6" width="5" height="1" fill="#f72585" />
        <rect x="3" y="9" width="2" height="2" fill="#00f5d4" />
        <rect x="6" y="9" width="7" height="1" fill="#7b2ff7" />
        <rect x="1" y="11" width="2" height="2" fill="#00f5d4" />
        <rect x="4" y="11" width="5" height="1" fill="#f72585" />
      </svg>
    ),
    title: "DEVELOPPEMENT",
    desc: "Code propre et performant, du front-end au back-end.",
    features: ["React / Next.js", "API & Backend", "Performance"],
    color: "pixel-magenta",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="7" y="1" width="2" height="2" fill="#f72585" />
        <rect x="5" y="3" width="2" height="2" fill="#f72585" />
        <rect x="9" y="3" width="2" height="2" fill="#f72585" />
        <rect x="3" y="5" width="2" height="2" fill="#f72585" />
        <rect x="11" y="5" width="2" height="2" fill="#f72585" />
        <rect x="7" y="7" width="2" height="2" fill="#00f5d4" />
        <rect x="5" y="9" width="6" height="2" fill="#7b2ff7" />
        <rect x="6" y="11" width="4" height="2" fill="#7b2ff7" />
        <rect x="7" y="13" width="2" height="2" fill="#7b2ff7" />
      </svg>
    ),
    title: "ANIMATION",
    desc: "Animations fluides et immersives avec GSAP et motion design.",
    features: ["GSAP / ScrollTrigger", "Motion Design", "Micro-interactions"],
    color: "pixel-purple",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="3" y="2" width="10" height="12" fill="#7b2ff7" />
        <rect x="4" y="3" width="8" height="10" fill="#0d0221" />
        <rect x="5" y="4" width="6" height="3" fill="#f72585" />
        <rect x="5" y="8" width="4" height="1" fill="#00f5d4" />
        <rect x="5" y="10" width="6" height="1" fill="#ffffff" opacity="0.3" />
        <rect x="5" y="11" width="3" height="1" fill="#ffffff" opacity="0.3" />
      </svg>
    ),
    title: "BRANDING",
    desc: "Identites visuelles memorables qui racontent votre histoire.",
    features: ["Logo Design", "Charte Graphique", "Direction Artistique"],
    color: "pixel-orange",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="1" y="3" width="14" height="10" fill="#7b2ff7" />
        <rect x="2" y="4" width="12" height="8" fill="#0d0221" />
        <rect x="4" y="6" width="2" height="2" fill="#00f5d4" />
        <rect x="7" y="5" width="4" height="4" fill="#f72585" opacity="0.6" />
        <rect x="8" y="6" width="2" height="2" fill="#f72585" />
        <rect x="12" y="7" width="1" height="3" fill="#00f5d4" opacity="0.5" />
        <rect x="3" y="9" width="10" height="1" fill="#7b2ff7" opacity="0.4" />
      </svg>
    ),
    title: "CONTENU VIDEO",
    desc: "Production video et editing pour vos reseaux et campagnes.",
    features: ["Montage Video", "Reels & Shorts", "Storytelling"],
    color: "pixel-blue",
  },
  {
    icon: (
      <svg viewBox="0 0 16 16" className="w-10 h-10 pixel-render">
        <rect x="2" y="2" width="5" height="5" fill="#00f5d4" />
        <rect x="9" y="2" width="5" height="5" fill="#f72585" />
        <rect x="2" y="9" width="5" height="5" fill="#f72585" />
        <rect x="9" y="9" width="5" height="5" fill="#00f5d4" />
        <rect x="7" y="7" width="2" height="2" fill="#7b2ff7" />
      </svg>
    ),
    title: "STRATEGIE",
    desc: "Conseil et accompagnement pour votre presence digitale.",
    features: ["Audit Digital", "SEO / SEA", "Social Media"],
    color: "pixel-green",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".services-title", {
        scrollTrigger: {
          trigger: ".services-title",
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 60,
        scale: 0.9,
        stagger: { each: 0.12, from: "start" },
        duration: 0.7,
        ease: "back.out(1.4)",
      });

      // Hover-like pulse on each card icon
      const cards = gsap.utils.toArray<HTMLElement>(".service-icon");
      cards.forEach((icon) => {
        gsap.to(icon, {
          y: -5,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random() * 2,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-pixel-darker/50"
    >
      <div className="max-w-6xl mx-auto">
        <div className="services-title mb-16">
          <span className="font-[family-name:var(--font-pixel)] text-[10px] text-pixel-purple">
            {"// 02"}
          </span>
          <h2 className="font-[family-name:var(--font-pixel)] text-xl sm:text-2xl text-pixel-magenta mt-2">
            SERVICES
          </h2>
          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-pixel-magenta to-pixel-cyan" />
        </div>

        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="service-card group bg-pixel-mid/40 border-2 border-pixel-purple/20 hover:border-pixel-purple/60 transition-all duration-300 cursor-default overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pixel-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader>
                <div className="service-icon mb-3">{service.icon}</div>
                <CardTitle
                  className={`font-[family-name:var(--font-pixel)] text-xs text-${service.color}`}
                >
                  {service.title}
                </CardTitle>
                <CardDescription className="font-[family-name:var(--font-pixel)] text-[8px] leading-relaxed text-foreground/60">
                  {service.desc}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="font-[family-name:var(--font-pixel)] text-[7px] text-foreground/50"
                    >
                      <span className="text-pixel-cyan mr-1">+</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
