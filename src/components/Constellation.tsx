"use client";

import { useRef } from "react";
import Image from "next/image";
import { getAsset } from "@/content/assets";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fiveSteps } from "@/content/site";
import { CtaRow, Marked } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

// Growth path: five stars rising left → right.
const NODES: [number, number][] = [
  [80, 410],
  [210, 300],
  [330, 350],
  [430, 200],
  [545, 85],
];

// Deterministic pseudo-random so server and client render the same sky.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const r1 = rng(7);
const SKY = Array.from({ length: 70 }, () => ({ x: r1() * 100, y: r1() * 100, r: r1() * 1.3 + 0.4, o: r1() * 0.6 + 0.2 }));
const r2 = rng(42);
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  x: Math.round(r2() * 620 - 10),
  y: Math.round(r2() * 500),
  node: i % NODES.length,
}));

export function Constellation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          el.classList.remove("constellation--static");
          const q = gsap.utils.selector(el);
          const cards = q(".step-card");
          const nodes = q(".c-node");
          const halos = q(".c-halo");
          const labels = q(".c-label");
          const lines = q(".c-line");
          const parts = q(".c-particle");
          const bars = q(".constellation__progress i");

          gsap.set(cards, { autoAlpha: 0, y: 48 });
          gsap.set(cards[0], { autoAlpha: 1, y: 0 });
          gsap.set(nodes, { scale: 0.3, opacity: 0.3, transformOrigin: "50% 50%" });
          gsap.set(halos, { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
          gsap.set(labels, { opacity: 0, y: 8 });
          gsap.set(lines, { strokeDashoffset: 1 });
          gsap.set(q(".c-finale"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: q(".constellation__stage")[0],
              start: "top top",
              end: desktop ? "+=460%" : "+=320%",
              pin: true,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // 1) Scattered inquiries drift in and gather on the five stars.
          parts.forEach((p, i) => {
            const [tx, ty] = NODES[PARTICLES[i].node];
            tl.to(p, { attr: { cx: tx, cy: ty }, opacity: 1, duration: 1.2, ease: "power2.inOut" }, i * 0.015);
          });
          tl.to(parts, { opacity: 0, duration: 0.3 }, ">-0.2");

          // 2) Each step lights its star, draws the link, and swaps the card.
          NODES.forEach((_, i) => {
            const at = `step${i}`;
            tl.addLabel(at);
            if (i > 0) {
              tl.to(lines[i - 1], { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, at);
              tl.to(cards[i - 1], { autoAlpha: 0, y: -48, duration: 0.45, ease: "power2.in" }, at);
              tl.fromTo(cards[i], { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, `${at}+=0.4`);
            }
            const lit = i > 0 ? `${at}+=0.45` : at;
            tl.to(nodes[i], { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)" }, lit);
            tl.to(halos[i], { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" }, lit);
            tl.to(labels[i], { opacity: 1, y: 0, duration: 0.35 }, lit);
            tl.to(bars[i], { scaleX: 1, duration: 0.5 }, lit);
            tl.to({}, { duration: 0.7 }); // hold so each step can be read
          });

          // 3) Finale: the whole constellation glows.
          tl.to(q(".c-finale"), { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" });
          tl.to({}, { duration: 0.4 });

          // Slow parallax on the background sky across the whole pin.
          tl.fromTo(q(".sky-far"), { y: 0 }, { y: desktop ? -70 : -40, duration: tl.duration() }, 0);
          tl.fromTo(q(".sky-near"), { y: 0 }, { y: desktop ? -150 : -80, duration: tl.duration() }, 0);

          return () => el.classList.add("constellation--static");
        },
      );

      // Web-font swap shifts layout; recompute trigger positions once fonts are in.
      if (typeof document !== "undefined" && document.fonts) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} className="constellation constellation--static" aria-labelledby="growth-title">
      <div className="container constellation__intro">
        <h2 id="growth-title" className="h2" data-reveal>
          <Marked text={fiveSteps.title} word="có kế hoạch" />
        </h2>
      </div>

      <div className="constellation__stage">
        {getAsset("constellationSky").src && (
          <Image className="constellation__bgimg" src={getAsset("constellationSky").src!} alt="" fill sizes="100vw" />
        )}
        <svg className="constellation__sky" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
          <g className="sky-far" fill="#EEF2F6">
            {SKY.slice(0, 40).map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.12} opacity={s.o * 0.6} />
            ))}
          </g>
          <g className="sky-near" fill="#EEF2F6">
            {SKY.slice(40).map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y + 10} r={s.r * 0.16} opacity={s.o} />
            ))}
          </g>
        </svg>

        <div className="container constellation__layout">
          <div className="constellation__map">
            <svg viewBox="0 0 620 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Chòm sao năm bước tăng trưởng">
              <defs>
                <radialGradient id="c-glow">
                  <stop offset="0" stopColor="#F2B04B" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#F2B04B" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="c-finale-g">
                  <stop offset="0" stopColor="#F2B04B" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#F2B04B" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse className="c-finale" cx="315" cy="250" rx="300" ry="230" fill="url(#c-finale-g)" />
              {/* faint guide */}
              <polyline points={NODES.map((n) => n.join(",")).join(" ")} fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="3 8" />
              {/* drawn links */}
              {NODES.slice(1).map((n, i) => (
                <line
                  key={i}
                  className="c-line"
                  x1={NODES[i][0]}
                  y1={NODES[i][1]}
                  x2={n[0]}
                  y2={n[1]}
                  pathLength={1}
                  strokeDasharray="1"
                  stroke="#F2B04B"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              {/* converging inquiries */}
              {PARTICLES.map((p, i) => (
                <circle key={i} className="c-particle" cx={p.x} cy={p.y} r="3.2" fill="#F2B04B" opacity="0" />
              ))}
              {NODES.map(([x, y], i) => (
                <g key={i}>
                  <circle className="c-halo" cx={x} cy={y} r="42" fill="url(#c-glow)" />
                  <path
                    className="c-node"
                    d={`M${x} ${y - 18}c1.2 11.6 6.4 16.8 18 18v.1c-11.6 1.2-16.8 6.4-18 18h-.1c-1.2-11.6-6.4-16.8-18-18v-.1c11.6-1.2 16.8-6.4 18-18z`}
                    fill="#F2B04B"
                  />
                  <text className="c-label" x={x} y={y + 46} textAnchor="middle" fill="#EEF2F6" fontSize="17" fontWeight="700" fontFamily="inherit">
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="constellation__cards">
            {fiveSteps.items.map((s, i) => (
              <article className="step-card" key={i}>
                <div className="step-card__num" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3>
                  {i + 1}) {s.title}
                </h3>
                <p>{s.text.charAt(0).toUpperCase() + s.text.slice(1)}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="constellation__progress" aria-hidden>
          {NODES.map((_, i) => (
            <span key={i}>
              <i />
            </span>
          ))}
        </div>
      </div>

      <div className="container constellation__outro on-ink">
        <CtaRow center />
      </div>
    </section>
  );
}
