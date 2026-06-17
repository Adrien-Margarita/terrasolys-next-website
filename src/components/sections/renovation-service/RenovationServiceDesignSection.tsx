"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import { designPillars } from "./renovationServiceData";

export default function RenovationServiceDesignSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from("[data-design-kicker]", { y: 18, opacity: 0, duration: 0.5 })
        .from(
          "[data-design-title-line] > span",
          { yPercent: 105, duration: 0.74, stagger: 0.075 },
          "-=0.12",
        )
        .from(
          "[data-design-item]",
          { y: 42, opacity: 0, scale: 0.98, duration: 0.62, stagger: 0.07 },
          "-=0.28",
        );

      gsap.fromTo(
        "[data-design-image]",
        { scale: 1.1, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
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
      className="relative flex min-h-screen items-center overflow-hidden bg-mist px-[19px] py-[104px] text-cyprus md:px-[64px] md:py-[120px]"
    >
      <div className="mx-auto grid w-[1524px] max-w-full gap-12 lg:grid-cols-[minmax(360px,0.46fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div className="relative min-h-[560px] overflow-hidden rounded-[18px] bg-cyprus">
          <div
            data-design-image
            className="absolute inset-0 bg-cover bg-center opacity-90 will-change-transform"
            style={{ backgroundImage: `url(${batimentAgricolePhotovoltaique.src})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyprus/68 via-cyprus/12 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
            <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-primary">
              Enervia
            </p>
            <p className="mt-4 max-w-[430px] text-[clamp(30px,3vw,52px)] font-semibold leading-[1] tracking-[-0.045em]">
              Une toiture rénovée, désamiantée si nécessaire, prête à produire.
            </p>
          </div>
        </div>

        <div>
          <p
            data-design-kicker
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-primary"
          >
            Diagnostic, désamiantage, rénovation
          </p>
          <h2 className="max-w-[980px] text-[clamp(42px,5.2vw,92px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
            <span
              data-design-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">Rénover avec</span>
            </span>
            <span
              data-design-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">
                une vraie <span className="text-primary">vision solaire</span>.
              </span>
            </span>
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {designPillars.map((item) => (
              <div
                data-design-item
                key={item}
                className="border-t border-cyprus/14 pt-5"
              >
                <p className="text-[18px] font-semibold leading-[1.25]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
