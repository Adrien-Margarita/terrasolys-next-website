"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";

const steps = [
  {
    number: "01",
    eyebrow: "Diagnostic",
    title: "Comprendre votre exploitation",
    description:
      "Nous partons de vos usages agricoles : stockage, élevage, matériel, flux de circulation et contraintes du site.",
  },
  {
    number: "02",
    eyebrow: "Faisabilité",
    title: "Évaluer le potentiel du foncier",
    description:
      "Orientation, accès, raccordement, surface disponible et production solaire sont étudiés pour cadrer un projet réaliste.",
  },
  {
    number: "03",
    eyebrow: "Conception",
    title: "Dessiner un bâtiment utile",
    description:
      "Le bâtiment est pensé pour servir l'activité agricole avant tout, avec une toiture adaptée à la production photovoltaïque.",
  },
  {
    number: "04",
    eyebrow: "Montage",
    title: "Structurer le projet",
    description:
      "Nous coordonnons les étapes techniques, administratives et partenaires pour faire avancer le projet avec clarté.",
  },
  {
    number: "05",
    eyebrow: "Réalisation",
    title: "Construire et mettre en service",
    description:
      "Du chantier à la mise en production, Enervia accompagne la livraison d'un bâtiment agricole durable et exploitable.",
  },
];

export default function HomeProcessSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 78%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        })
        .from("[data-process-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-process-title-line] > span",
          {
            yPercent: 105,
            duration: 0.76,
            stagger: 0.08,
          },
          "-=0.14",
        )
        .from(
          "[data-process-copy]",
          {
            y: 22,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.3",
        );

      media.add("(min-width: 1024px)", () => {
        const root = rootRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const progress = progressRef.current;
        if (!root || !viewport || !track || !progress) return undefined;

        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const getScrollLength = () => getDistance() + window.innerHeight * 1.25;

        gsap.set("[data-process-card]", {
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
          .to({}, { duration: 0.18 })
          .to(track, {
            x: () => -getDistance(),
            duration: 0.6,
            ease: "none",
          })
          .to({}, { duration: 0.22 });

        gsap.to(progress, {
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

        gsap.to("[data-process-card]", {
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
        };
      });

      media.add("(max-width: 1023px)", () => {
        gsap.from("[data-process-card]", {
          y: 34,
          opacity: 0,
          duration: 0.58,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-process-list]",
            start: "top 74%",
            once: true,
          },
        });
      });

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.08,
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

      gsap.fromTo(
        "[data-process-glow]",
        {
          yPercent: -10,
          opacity: 0.45,
        },
        {
          yPercent: 18,
          opacity: 0.75,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="processus"
      aria-labelledby="process-title"
      className="relative isolate overflow-hidden bg-cyprus px-[19px] py-[112px] text-white md:px-[64px] md:py-[140px] lg:flex lg:min-h-screen lg:items-center lg:py-[72px]"
    >
      <div
        ref={imageRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url(${batimentAgricolePhotovoltaique.src})`,
        }}
      />
      <div className="absolute inset-0 z-[1] bg-cyprus/42" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-cyprus/34 via-cyprus/12 to-cyprus/64" />
      <div
        data-process-glow
        className="absolute left-1/2 top-10 z-[3] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/22 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <div className="max-w-[900px] lg:translate-y-8">
          <p
            data-process-eyebrow
            className="mb-5 text-[15px] font-medium uppercase tracking-[0.22em] text-white/70"
          >
            Accompagnement de projet agricole
          </p>
          <h2
            id="process-title"
            className="text-[clamp(42px,5.2vw,92px)] leading-[1.02] tracking-[clamp(-0.5px,-0.03vw,-0.2px)] text-white"
          >
            <span
              data-process-title-line
              className="relative block overflow-hidden pb-[0.08em]"
            >
              <span className="block">Du terrain au</span>
            </span>
            <span
              data-process-title-line
              className="relative block overflow-hidden pb-[0.08em]"
            >
              <span className="block">
                bâtiment <span className="text-primary">productif</span>
              </span>
            </span>
          </h2>
          <p
            data-process-copy
            className="mt-6 max-w-[720px] text-[clamp(19px,1.35vw,24px)] leading-[1.35] text-white/74"
          >
            Chaque projet de bâtiment agricole photovoltaïque avance par étapes
            claires, depuis l'analyse du besoin jusqu'à la mise en service de
            l'installation solaire.
          </p>
        </div>

        <div
          ref={viewportRef}
          className="mt-12 overflow-visible lg:mt-14 lg:w-full lg:overflow-hidden"
        >
          <div
            ref={trackRef}
            data-process-list
            className="grid gap-4 lg:flex lg:w-max lg:gap-5"
          >
            {steps.map((step) => (
              <article
                data-process-card
                key={step.number}
                className="group relative min-h-[340px] overflow-hidden rounded-[20px] border border-white/16 bg-white/92 p-6 text-cyprus shadow-[0_24px_70px_rgba(0,0,0,0.16)] backdrop-blur-md lg:min-h-[330px] lg:w-[400px] lg:p-6"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                <p className="text-[72px] font-semibold leading-none tracking-[-0.08em] text-primary/12 lg:text-[92px]">
                  {step.number}
                </p>
                <div className="mt-7">
                  <p className="mb-3 text-[14px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {step.eyebrow}
                  </p>
                  <h3 className="max-w-[320px] text-[clamp(27px,2vw,36px)] font-semibold leading-[1.05] tracking-[-0.03em] text-cyprus">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.45] text-cyprus/68">
                    {step.description}
                  </p>
                </div>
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
