"use client";

import React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { designPillars, proofItems } from "./constructionServiceData";

export default function ConstructionServiceHeroSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-construction-kicker]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-construction-title-line] > span",
          {
            yPercent: 105,
            duration: 0.78,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-construction-hero-copy]",
          {
            y: 26,
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
          },
          "-=0.34",
        )
        .from(
          "[data-construction-hero-card]",
          {
            y: 48,
            opacity: 0,
            scale: 0.97,
            duration: 0.7,
          },
          "-=0.32",
        );

      gsap.fromTo(
        "[data-construction-hero-media]",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden px-[19px] pb-[56px] pt-[118px] text-white md:px-[64px] md:pb-[64px] md:pt-[132px]"
    >
      <video
        data-construction-hero-media
        src="/videos/enervia.mp4"
        muted
        autoPlay
        playsInline
        loop
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-cyprus/46" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyprus/55 via-cyprus/40 to-cyprus/20" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-cyprus to-transparent" />

      <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(390px,0.42fr)] lg:items-end lg:gap-16">
        <div>
          <Link
            href="/services"
            data-construction-kicker
            className="mb-5 inline-flex text-[15px] font-medium text-white/62 transition hover:text-white"
          >
            Services Enervia
          </Link>
          <p
            data-construction-kicker
            className="mb-4 text-[14px] font-medium uppercase tracking-[0.2em] text-primary"
          >
            Construction bâtiment agricole photovoltaïque
          </p>
          <h1 className="max-w-[1120px] text-[clamp(44px,6.3vw,116px)] font-semibold leading-[1.01] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
            {["Construire un", "bâtiment agricole"].map((line) => (
              <span
                key={line}
                data-construction-title-line
                className="relative block overflow-hidden pb-[0.11em]"
              >
                <span className="block">{line}</span>
              </span>
            ))}
            <span
              data-construction-title-line
              className="relative block overflow-hidden pb-[0.11em]"
            >
              <span className="block text-primary">photovoltaïque</span>
            </span>
          </h1>
          <p
            data-construction-hero-copy
            className="mt-5 max-w-[760px] text-[clamp(18px,1.35vw,25px)] leading-[1.38] text-white/76"
          >
            Enervia accompagne les exploitations agricoles dans la construction
            de bâtiments photovoltaïques utiles, durables et pensés pour la
            réalité du terrain.
          </p>
          <div
            data-construction-hero-copy
            className="mt-6 flex flex-wrap gap-2"
          >
            {designPillars.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[15px] font-medium text-white/82 backdrop-blur-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div
          data-construction-hero-card
          className="rounded-[18px] border border-white/16 bg-white/10 p-5 backdrop-blur-md md:p-6"
        >
          <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-primary">
            Projet agricole Enervia
          </p>
          <p className="mt-4 text-[clamp(24px,2.2vw,36px)] font-semibold leading-[1] tracking-[-0.045em]">
            Un hangar agricole solaire doit d&apos;abord servir votre exploitation.
          </p>
          <div className="mt-5 grid gap-2">
            {proofItems.map((item) => (
              <div
                key={item.label}
                className="flex items-end justify-between gap-5 border-t border-white/14 pt-2.5"
              >
                <p className="text-[42px] font-semibold leading-none tracking-[-0.08em] text-primary">
                  {item.value}
                </p>
                <p className="max-w-[190px] text-right text-[14px] font-medium leading-[1.25] text-white/66">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="group relative mt-6 inline-flex h-12 items-center overflow-hidden rounded-full bg-primary px-6 text-[16px] font-semibold text-white"
          >
            <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative z-10 transition-colors duration-300 group-hover:text-cyprus">
              Étudier mon projet
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
