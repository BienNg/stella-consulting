"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Page motion: hero entrance, floating cards, scroll reveals, progress bars. */
export function PageEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.documentElement.classList.add("js-anim");

      gsap.from(".hero [data-hero]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.09,
      });

      gsap.to(".hero .float-card", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.35,
      });

      const reveal = (els: Element | Element[]) => {
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.08,
          overwrite: true,
        });
      };

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: reveal,
        onEnterBack: reveal,
      });

      // Ensure anything already in (or near) view is visible after layout.
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
            gsap.set(el, { opacity: 1, y: 0 });
          }
        });
      });

      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => el.classList.add("is-on"),
        });
      });

      return () => document.documentElement.classList.remove("js-anim");
    });

    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
