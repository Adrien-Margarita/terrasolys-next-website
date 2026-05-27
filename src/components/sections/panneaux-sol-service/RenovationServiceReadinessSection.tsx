"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectChecks } from "./renovationServiceData";

export default function RenovationServiceReadinessSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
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
      className="flex min-h-screen items-center bg-white px-[19px] py-[104px] text-cyprus md:px-[64px] md:py-[120px]"
    >
      <div className="mx-auto w-[1524px] max-w-full">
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
              className="rounded-[18px] border border-cyprus/10 bg-mist p-6 md:p-7"
            >
              <h3 className="text-[clamp(27px,2.4vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {block.title}
              </h3>
              <p className="mt-5 text-[17px] leading-[1.55] text-cyprus/68">
                {block.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
