"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCases } from "./constructionServiceData";

export default function ConstructionServiceUseCasesSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from("[data-use-kicker]", { y: 18, opacity: 0, duration: 0.5 })
        .from(
          "[data-use-title-line] > span",
          { yPercent: 105, duration: 0.74, stagger: 0.075 },
          "-=0.12",
        )
        .from(
          "[data-use-item]",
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
      className="flex min-h-screen items-center bg-cyprus px-[19px] py-[104px] text-white md:px-[64px] md:py-[120px]"
    >
      <div className="mx-auto w-[1524px] max-w-full">
        <p
          data-use-kicker
          className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
        >
          Construction agricole solaire
        </p>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(420px,0.52fr)] lg:items-end">
          <h2 className="text-[clamp(44px,5.8vw,108px)] font-semibold leading-[1.01] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
            <span
              data-use-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">Un bâtiment utile,</span>
            </span>
            <span
              data-use-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">
                une toiture <span className="text-primary">productive</span>.
              </span>
            </span>
          </h2>
          <p
            data-use-item
            className="text-[clamp(19px,1.35vw,25px)] leading-[1.42] text-white/70"
          >
            Un bâtiment agricole photovoltaïque doit répondre à vos usages avant
            de produire de l&apos;énergie : stockage, élevage, circulation, hauteur
            utile et évolution de l&apos;exploitation guident la conception.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {useCases.map((item) => (
            <article
              data-use-item
              key={item.title}
              className="rounded-[18px] border border-white/12 bg-white/8 p-6 backdrop-blur-md md:p-7"
            >
              <h3 className="text-[clamp(27px,2.4vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {item.title}
              </h3>
              <p className="mt-5 text-[17px] leading-[1.5] text-white/66">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
