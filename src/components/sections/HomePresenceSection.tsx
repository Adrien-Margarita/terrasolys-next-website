"use client";

import React from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import presenceData from "./homePresenceData.json";

const HomePresenceMap = dynamic(() => import("./HomePresenceMap"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center bg-cyprus text-[15px] font-semibold text-white/62">
      Chargement de la carte
    </div>
  ),
});

export default function HomePresenceSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 1024px)", () => {
        const pinTrigger = ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "+=120%",
          pin: true,
          pinSpacing: true,
          pinType: "fixed",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        return () => pinTrigger.kill(true);
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 64%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        })
        .from("[data-presence-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-presence-title-line] > span",
          {
            yPercent: 105,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-presence-copy]",
          {
            y: 22,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.32",
        )
        .from(
          "[data-presence-map]",
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.74,
          },
          "-=0.34",
        )
        .from(
          "[data-presence-card]",
          {
            y: 34,
            opacity: 0,
            duration: 0.56,
            stagger: 0.06,
          },
          "-=0.32",
        );
    }, rootRef);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-mist px-[19px] pb-[64px] pt-[112px] text-cyprus md:px-[44px] md:pb-[72px] md:pt-[132px] xl:h-[100svh] xl:px-[64px] xl:pb-9 xl:pt-[146px]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyprus/10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42vw] bg-[radial-gradient(circle_at_55%_42%,rgba(108,141,214,0.18),transparent_46%)] xl:block" />
      <div className="mx-auto grid w-[1524px] max-w-full gap-8 xl:grid-cols-[minmax(0,0.74fr)_minmax(560px,0.86fr)] xl:items-center xl:gap-12">
        <div className="relative z-10">
          <p
            data-presence-eyebrow
            className="mb-4 text-[15px] font-semibold uppercase tracking-[0.22em] text-primary"
          >
            Présence terrain
          </p>
          <h2 className="max-w-[820px] text-[clamp(36px,4.2vw,68px)] font-semibold leading-[0.98] tracking-[clamp(-0.5px,-0.035vw,-0.2px)]">
            <span
              data-presence-title-line
              className="relative block overflow-hidden pb-[0.05em]"
            >
              <span className="block">Des relais proches</span>
            </span>
            <span
              data-presence-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">
                de vos <span className="text-primary">projets</span>.
              </span>
            </span>
          </h2>
          <p
            data-presence-copy
            className="mt-5 max-w-[640px] text-[clamp(16px,1vw,18px)] leading-[1.42] text-cyprus/68"
          >
            Enervia pilote ses projets depuis la Manche et le Var, avec une équipe
            mobile structurée pour intervenir sur l&apos;ensemble des territoires à fort
            potentiel photovoltaïque.
          </p>

          <div
            data-presence-card
            className="mt-5 max-w-[680px] border-y border-cyprus/12 py-3.5 xl:mt-6"
          >
            <dl className="grid gap-3.5 md:grid-cols-2">
              {presenceData.offices.map((office) => (
                <div key={office.id}>
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
                    {office.role}
                  </dt>
                  <dd className="mt-2 text-[clamp(17px,1.08vw,21px)] font-semibold leading-[1.12] text-cyprus">
                    {office.city}
                  </dd>
                  <dd className="mt-2 text-[14px] leading-[1.42] text-cyprus/62">
                    {office.address}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            data-presence-card
            className="mb-5 mt-5 flex max-w-[680px] flex-wrap gap-x-6 gap-y-3 text-[13px] font-semibold text-cyprus/58 xl:mb-7"
          >
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" />
              Implantations Enervia
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full border-2 border-cyprus/65 bg-white" />
              Couverture commerciale
            </span>
          </div>
        </div>

        <div
          data-presence-map
          className="relative z-10 overflow-hidden rounded-[28px] border border-white/70 bg-white/52 p-2 shadow-[0_30px_110px_rgba(11,33,49,0.18)] backdrop-blur-xl md:p-3"
        >
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-cyprus/8" />
          <div className="relative h-[420px] overflow-hidden rounded-[22px] bg-cyprus/5 md:h-[500px] xl:h-[calc(100svh-218px)] xl:min-h-[420px] xl:max-h-[620px]">
            <HomePresenceMap />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cyprus/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
