"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectChecks } from "./renovationServiceData";

export default function RenovationServiceReadinessSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from("[data-ready-kicker]", { y: 18, opacity: 0, duration: 0.5 })
        .from(
          "[data-ready-title-line] > span",
          { yPercent: 105, duration: 0.74, stagger: 0.075 },
          "-=0.12",
        )
        .from(
          "[data-ready-item]",
          { y: 44, opacity: 0, scale: 0.98, duration: 0.64, stagger: 0.08 },
          "-=0.28",
        );

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "+=55%",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        });

        return () => trigger.kill();
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-cyprus px-[19px] py-[104px] text-white md:px-[64px] md:py-[120px]"
    >
      <div className="absolute -inset-px bg-[linear-gradient(135deg,rgba(32,65,135,0.26)_0%,rgba(11,33,49,0.78)_42%,rgba(11,33,49,0.86)_100%)]" />
      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <p
          data-ready-kicker
          className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-primary"
        >
          Vérifier le terrain
        </p>
        <h2 className="max-w-[1120px] text-[clamp(42px,5.2vw,96px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
          <span
            data-ready-title-line
            className="relative block overflow-hidden pb-[0.1em]"
          >
              <span className="block">Les points à vérifier</span>
          </span>
          <span
            data-ready-title-line
            className="relative block overflow-hidden pb-[0.1em]"
          >
            <span className="block">
                avant d&apos;<span className="text-primary">implanter</span>.
            </span>
          </span>
        </h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {projectChecks.map((block) => (
            <article
              data-ready-item
              key={block.title}
              className="rounded-[18px] border border-white/14 bg-white/10 p-6 text-white shadow-[0_24px_70px_rgba(0,0,0,0.1)] backdrop-blur-md md:p-7"
            >
              <h3 className="text-[clamp(27px,2.4vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {block.title}
              </h3>
              <p className="mt-5 text-[17px] leading-[1.55] text-white/68">
                {block.text}
              </p>
            </article>
          ))}
        </div>
        <a
          href="/contact"
          className="group relative mt-9 inline-flex min-h-[52px] items-center overflow-hidden rounded-full bg-primary px-7 py-4 text-[17px] font-semibold text-white shadow-[0_18px_48px_rgba(32,65,135,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
          <span className="relative z-10 transition-colors duration-300 group-hover:text-cyprus">
            Vérifier mon terrain
          </span>
        </a>
      </div>
    </section>
  );
}
