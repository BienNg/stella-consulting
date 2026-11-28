"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Light, page-wide motion: fade-up reveals, hero entrance, stat count-ups, timeline road draw. */
export function PageEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.documentElement.classList.add("js-anim");

      // Hero entrance
      gsap.from(".hero [data-hero]", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 });
      gsap.from(".hero__art", { scale: 0.92, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.15 });

      // Fade-up reveals
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      // Count-ups
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("vi-VN");
          },
        });
      });

      // Timeline road draws itself
      const road = document.querySelector<SVGPathElement>(".timeline__road path.road-line");
      if (road) {
        gsap.fromTo(
          road,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 80%", end: "bottom 60%", scrub: 0.6 } },
        );
      }

      return () => document.documentElement.classList.remove("js-anim");
    });

    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
