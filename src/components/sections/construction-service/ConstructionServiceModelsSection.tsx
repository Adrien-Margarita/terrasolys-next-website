"use client";

import React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildingModels } from "./constructionServiceData";

export default function ConstructionServiceModelsSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      gsap.utils.toArray<HTMLElement>("[data-model-panel]").forEach((panel) => {
        media.add("(min-width: 1024px)", () => {
          const trigger = ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            end: "+=72%",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
          });

          return () => trigger.kill();
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: panel,
              start: "top 64%",
              once: true,
            },
            defaults: {
              ease: "power3.out",
            },
          })
          .from(panel.querySelectorAll("[data-model-eyebrow]"), {
            y: 18,
            opacity: 0,
            duration: 0.48,
          })
          .from(
            panel.querySelectorAll("[data-model-title-line] > span"),
            {
              yPercent: 105,
              duration: 0.74,
              stagger: 0.08,
            },
            "-=0.12",
          )
          .from(
            panel.querySelectorAll("[data-model-copy], [data-model-spec]"),
            {
              y: 22,
              opacity: 0,
              duration: 0.58,
              stagger: 0.06,
            },
            "-=0.28",
          )
          .from(
            panel.querySelectorAll("[data-model-image]"),
            {
              y: 42,
              opacity: 0,
              scale: 0.98,
              duration: 0.72,
              stagger: 0.08,
            },
            "-=0.52",
          );

      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className="bg-white text-cyprus">
      {buildingModels.map((model, index) => (
        <article
          data-model-panel
          key={model.title}
          className="relative flex min-h-screen items-center overflow-hidden px-[19px] pb-[72px] pt-[116px] md:px-[64px] md:pb-[88px] md:pt-[132px] lg:h-screen lg:min-h-0 lg:pb-[46px] lg:pt-[128px]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyprus/10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52vw] bg-mist lg:block" />

          <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-8 lg:grid-cols-[minmax(300px,0.36fr)_minmax(0,0.64fr)] lg:items-center lg:gap-12 xl:gap-16">
            <div>
              <p
                data-model-eyebrow
                className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-primary"
              >
                {index === 0 ? "Modèles de bâtiments" : `Modèle ${String(index + 1).padStart(2, "0")}`}
              </p>

              <h2 className="max-w-[560px] text-[clamp(32px,3.3vw,56px)] font-semibold leading-[1.04] tracking-[clamp(-0.45px,-0.032vw,-0.18px)]">
                <span
                  data-model-title-line
                  className="relative block overflow-hidden pb-[0.12em]"
                >
                  <span className="block">{model.title}</span>
                </span>
                <span
                  data-model-title-line
                  className="relative block overflow-hidden pb-[0.12em]"
                >
                  <span className="block text-primary">{model.subtitle}</span>
                </span>
              </h2>

              <div data-model-copy className="mt-5 flex flex-wrap gap-2">
                {"badge" in model && model.badge ? (
                  <span className="rounded-full bg-primary px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                    {model.badge}
                  </span>
                ) : null}
                <span className="rounded-full border border-cyprus/12 bg-mist px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.12em] text-cyprus/68">
                  {String(index + 1).padStart(2, "0")} / {String(buildingModels.length).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-6 grid max-w-[520px] gap-2 lg:mt-5 lg:gap-1.5">
                {model.specs.map((spec) => (
                  <li
                    data-model-spec
                    key={spec}
                    className="border-t border-cyprus/10 pt-2.5 text-[15px] font-medium leading-[1.35] text-cyprus/68 md:text-[16px] lg:pt-2 lg:text-[14px]"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="grid gap-4 lg:h-[calc(100vh-174px)] lg:grid-rows-2 lg:gap-5"
            >
              {model.images.map((image, imageIndex) => (
                <div
                  data-model-image
                  key={image.alt}
                  className="relative min-h-[260px] overflow-hidden rounded-[8px] bg-cyprus shadow-[0_24px_80px_rgba(11,33,49,0.12)] md:min-h-[330px] lg:h-full lg:min-h-0"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0 && imageIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cyprus/24 to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
