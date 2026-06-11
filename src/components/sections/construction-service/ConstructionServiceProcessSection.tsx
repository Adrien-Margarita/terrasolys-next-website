"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole.webp";
import { processSteps } from "./constructionServiceData";

export default function ConstructionServiceProcessSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from("[data-construction-process-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-construction-process-title-line] > span",
          { yPercent: 105, duration: 0.76, stagger: 0.08 },
          "-=0.14",
        );

      media.add("(min-width: 1024px)", () => {
        const root = rootRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const progress = progressRef.current;
        if (!root || !viewport || !track || !progress) return undefined;

        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const getScrollLength = () => getDistance() + window.innerHeight * 1.6;

        gsap.set("[data-construction-process-card]", {
          y: 72,
          opacity: 0,
          rotate: 1.5,
        });

        const horizontalTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${getScrollLength()}`,
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        horizontalTimeline
          .to({}, { duration: 0.28 })
          .to(track, {
            x: () => -getDistance(),
            duration: 0.5,
            ease: "none",
          })
          .to({}, { duration: 0.32 });

        const progressTween = gsap.to(progress, {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${getScrollLength()}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        const cardsTween = gsap.to("[data-construction-process-card]", {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 35%",
            once: true,
          },
        });

        ScrollTrigger.refresh();

        return () => {
          horizontalTimeline.kill();
          progressTween.kill();
          cardsTween.kill();
        };
      });

      media.add("(max-width: 1023px)", () => {
        gsap.from("[data-construction-process-card]", {
          y: 42,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-construction-process-list]",
            start: "top 76%",
            once: true,
          },
        });
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-cyprus px-[19px] py-[104px] text-white md:px-[64px] md:py-[120px] lg:flex lg:min-h-screen lg:items-center"
    >
      <div
        className="absolute -inset-px bg-cover bg-center opacity-58"
        style={{ backgroundImage: `url(${batimentAgricolePhotovoltaique.src})` }}
      />
      <div className="absolute -inset-px bg-cyprus/48" />
      <div className="absolute -inset-px bg-gradient-to-r from-cyprus/88 via-cyprus/52 to-cyprus/12" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyprus to-transparent" />

      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <div className="max-w-[980px]">
          <p
            data-construction-process-eyebrow
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
          >
            Méthode Enervia
          </p>
          <h2 className="text-[clamp(44px,5.8vw,108px)] font-semibold leading-[1.01] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
            <span
              data-construction-process-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">De l&apos;idée au bâtiment</span>
            </span>
            <span
              data-construction-process-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">
                agricole <span className="text-primary">photovoltaïque</span>.
              </span>
            </span>
          </h2>
        </div>

        <div
          ref={viewportRef}
          className="mt-10 overflow-visible lg:mt-12 lg:overflow-hidden"
        >
          <div
            ref={trackRef}
            data-construction-process-list
            className="grid gap-4 lg:flex lg:w-max lg:gap-5"
          >
            {processSteps.map((step) => (
              <article
                data-construction-process-card
                key={step.number}
                className="min-h-[300px] rounded-[18px] border border-white/18 bg-white/94 p-5 text-cyprus shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur-md lg:min-h-[300px] lg:w-[390px] lg:p-6"
              >
                <p className="text-[70px] font-semibold leading-none tracking-[-0.08em] text-primary/18 lg:text-[84px]">
                  {step.number}
                </p>
                <h3 className="mt-5 max-w-[320px] text-[clamp(26px,1.9vw,34px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.45] text-cyprus/66">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 hidden h-px w-full overflow-hidden bg-white/18 lg:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-primary"
          />
        </div>
      </div>
    </section>
  );
}
