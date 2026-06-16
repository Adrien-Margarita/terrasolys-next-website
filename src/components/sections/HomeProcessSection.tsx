"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/abris-de-prairie.webp";

const steps = [
  {
    number: "01",
    eyebrow: "Étude de faisabilité",
    title: "Comprendre votre exploitation",
    description:
      "Nous partons de vos usages agricoles : stockage, élevage, matériel, flux de circulation et contraintes du site.",
  },
  {
    number: "02",
    eyebrow: "Complétude du dossier",
    title: "Récuparation des différents éléments",
    description:
      "Nous collectons les informations techniques et administratives nécessaires à la conception du bâtiment et à l'étude de faisabilité.",
  },
  {
    number: "03",
    eyebrow: "Validation du projet",
    title: "Concevoir votre bâtiment",
    description:
      "Nous réalisons les plans et documents techniques pour valider le projet du permis de construire.",
  },
  {
    number: "04",
    eyebrow: "Montage de l'investisseur",
    title: "Structurer le projet",
    description:
      "Nous préparons le dossier pour les banques afin de structurer le projet pour le financement et la mise en service du bâtiment agricole.",
  },
  {
    number: "05",
    eyebrow: "Demande de raccordement ERDF",
    title: "Présentation du site pour devis",
    description:
      "Nous préparons le dossier pour le raccordement électrique ERDF et visite sur site pour implantation.",
  },
  {
    number: "06",
    eyebrow: "Signature du bail définitif",
    title: "Concrétisation du projet",
    description:
      "De la signature du bail définitif à la mise en service du bâtiment agricole photovoltaïque, Enervia est là pour vous accompagner.",
  },
];

export default function HomeProcessSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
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

      media.add("(min-width: 1280px)", () => {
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

        const cardsTween = gsap.to("[data-process-card]", {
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
          horizontalTimeline.scrollTrigger?.kill(true);
          progressTween.scrollTrigger?.kill(true);
          cardsTween.scrollTrigger?.kill(true);
          horizontalTimeline.kill();
          progressTween.kill();
          cardsTween.kill();
        };
      });

      media.add("(max-width: 1279px)", () => {
        gsap.fromTo(
          "[data-process-card]",
          {
            y: 34,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.03,
          yPercent: -2,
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
      className="relative isolate overflow-hidden bg-cyprus px-[19px] pt-[108px] pb-[48px] text-white md:px-[44px] md:pt-[120px] md:pb-[52px] xl:flex xl:min-h-[calc(100vh-96px)] xl:items-center xl:px-[64px] xl:pt-[120px] xl:pb-[40px]"
    >
      <div
        ref={imageRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url(${batimentAgricolePhotovoltaique.src})`,
        }}
      />
      <div className="absolute inset-0 z-[1] bg-cyprus/52" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-cyprus/40 via-cyprus/28 to-cyprus/78" />
      <div
        data-process-glow
        className="hidden md:block absolute left-1/2 top-[180px] z-[3] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/24 blur-3xl md:h-[460px] md:w-[460px] xl:top-[180px] xl:h-[520px] xl:w-[520px]"
      />

      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <div className="max-w-[900px]">
          <p
            data-process-eyebrow
            className="mb-3 text-[15px] font-medium uppercase tracking-[0.22em] text-white/80"
          >
            Accompagnement de projet agricole
          </p>
          <h2
            id="process-title"
            className="text-[clamp(42px,4.7vw,82px)] leading-[1.02] tracking-[clamp(-0.5px,-0.03vw,-0.2px)] text-white"
          >
            <span
              data-process-title-line
              className="relative block overflow-hidden pb-[0.05em]"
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
            className="mt-2 max-w-[720px] text-[clamp(16px,1.1vw,20px)] leading-[1.34] text-white/80"
          >
            Chaque projet de bâtiment agricole photovoltaïque avance par étapes
            claires, depuis l&apos;analyse du besoin jusqu&apos;à la mise en service de
            l&apos;installation solaire.
          </p>
        </div>

        <div
          ref={viewportRef}
          className="mt-4 overflow-visible xl:w-full xl:overflow-hidden"
        >
          <div
            ref={trackRef}
            data-process-list
            className="grid gap-4 sm:grid-cols-2 xl:flex xl:w-max xl:gap-5"
          >
            {steps.map((step) => (
              <article
                data-process-card
                key={step.number}
            className="group relative min-h-[180px] overflow-hidden rounded-[20px] border border-white/20 bg-white/95 p-4 text-cyprus shadow-[0_24px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl md:min-h-[190px] md:bg-white/90 md:p-5 xl:min-h-[220px] xl:w-[320px] xl:bg-white/70 xl:p-5"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                <p className="text-[44px] font-semibold leading-none tracking-[-0.08em] text-primary/62 md:text-[52px] xl:text-[56px]">
                  {step.number}
                </p>
                <div className="mt-2 md:mt-3">
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {step.eyebrow}
                  </p>
                  <h3 className="max-w-[280px] text-[clamp(20px,5vw,28px)] font-semibold leading-[1.05] tracking-[-0.03em] text-cyprus">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.45] text-cyprus/68">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 hidden h-px w-full overflow-hidden bg-white/18 xl:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-primary"
          />
        </div>
      </div>
    </section>
  );
}
