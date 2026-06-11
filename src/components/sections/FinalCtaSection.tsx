"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";

type FinalCtaSectionProps = {
  kicker?: string;
  titleFirstLine?: string;
  titleSecondLine?: string;
  titleHighlight?: string;
  copy?: string;
  href?: string;
  buttonLabel?: string;
};

export default function FinalCtaSection({
  kicker = "Lancer une étude",
  titleFirstLine = "Parlons de votre",
  titleSecondLine = "bâtiment",
  titleHighlight = "agricole",
  copy = "Une toiture à rénover, un bâtiment à construire, une ombrière ou un terrain à valoriser ? Enervia vous aide à identifier la bonne solution photovoltaïque.",
  href = "/contact",
  buttonLabel = "Étudier mon projet",
}: FinalCtaSectionProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const ctaRef = React.useRef<HTMLAnchorElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 72%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        })
        .from("[data-final-kicker]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-final-title-line] > span",
          {
            yPercent: 105,
            duration: 0.78,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-final-copy]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.34",
        )
        .from(
          "[data-final-cta]",
          {
            y: 20,
            opacity: 0,
            scale: 0.96,
            duration: 0.5,
          },
          "-=0.24",
        );

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.12,
          yPercent: -4,
        },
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
    }, rootRef);

    return () => context.revert();
  }, []);

  React.useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    const hoverIn = () => {
      gsap.to(cta, {
        y: -3,
        scale: 1.015,
        duration: 0.28,
        ease: "power3.out",
      });
    };

    const hoverOut = () => {
      gsap.to(cta, {
        y: 0,
        scale: 1,
        duration: 0.38,
        ease: "power3.out",
      });
    };

    cta.addEventListener("mouseenter", hoverIn);
    cta.addEventListener("mouseleave", hoverOut);

    return () => {
      cta.removeEventListener("mouseenter", hoverIn);
      cta.removeEventListener("mouseleave", hoverOut);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="etude"
      aria-labelledby="final-cta-title"
      className="relative flex min-h-screen items-center overflow-hidden bg-cyprus px-[19px] py-[112px] text-white md:px-[64px]"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center opacity-36 will-change-transform"
        style={{ backgroundImage: `url(${batimentAgricolePhotovoltaique.src})` }}
      />
      <div className="absolute inset-0 bg-cyprus/74" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyprus via-cyprus/74 to-cyprus/24" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyprus to-transparent" />
      <p className="pointer-events-none absolute -right-[4vw] bottom-[-3vw] text-[clamp(96px,22vw,360px)] font-semibold leading-none tracking-[-0.08em] text-white/[0.035]">
        ÉTUDE
      </p>

      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <p
          data-final-kicker
          className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
        >
          {kicker}
        </p>
        <h2
          id="final-cta-title"
          className="max-w-[1120px] text-[clamp(50px,7vw,142px)] font-semibold leading-[0.92] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]"
        >
          <span
            data-final-title-line
            className="relative block overflow-hidden pb-[0.1em]"
          >
            <span className="block">{titleFirstLine}</span>
          </span>
          <span
            data-final-title-line
            className="relative block overflow-hidden pb-[0.1em]"
          >
            <span className="block">
              {titleSecondLine} <span className="text-primary">{titleHighlight}</span>
            </span>
          </span>
        </h2>
        <p
          data-final-copy
          className="mt-8 max-w-[740px] text-[clamp(20px,1.55vw,30px)] leading-[1.38] text-white/74"
        >
          {copy}
        </p>
        <a
          ref={ctaRef}
          data-final-cta
          href={href}
          className="group relative mt-10 inline-flex min-h-[52px] items-center overflow-hidden rounded-full bg-primary px-7 py-4 text-[17px] font-semibold text-white shadow-[0_18px_48px_rgba(32,65,135,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
          <span className="relative z-10 transition-colors duration-300 group-hover:text-cyprus">
            {buttonLabel}
          </span>
        </a>
      </div>
    </section>
  );
}
