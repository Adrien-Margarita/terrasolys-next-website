"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/app/services/data";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

const highlights = [
  "Étude de faisabilité",
  "Valorisation solaire",
  "Accompagnement projet",
];

export default function ServicesPage() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-services-kicker]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-services-title-line] > span",
          {
            yPercent: 105,
            duration: 0.78,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-services-copy]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.34",
        )
        .from(
          "[data-services-highlight]",
          {
            y: 18,
            opacity: 0,
            duration: 0.46,
            stagger: 0.06,
          },
          "-=0.28",
        );

      gsap.from("[data-service-card]", {
        y: 54,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-services-grid]",
          start: "top 72%",
          once: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={rootRef} className="bg-cyprus text-white">
      <section className="relative isolate flex min-h-screen items-center overflow-hidden px-[19px] py-[128px] md:px-[64px] md:py-[152px]">
        <Image
          src={services[0].image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-30 size-full object-cover"
        />
        <div className="absolute inset-0 -z-20 bg-cyprus/70" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-cyprus via-cyprus/78 to-cyprus/18" />
        <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-cyprus to-transparent" />
        <p className="pointer-events-none absolute -right-[4vw] bottom-[-3vw] -z-10 text-[clamp(92px,20vw,320px)] font-semibold leading-none tracking-[-0.08em] text-white/[0.035]">
          SERVICES
        </p>

        <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-12 xl:grid-cols-[minmax(0,1fr)_440px] xl:items-end">
          <div>
            <p
              data-services-kicker
              className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/68"
            >
              Services Enervia
            </p>
            <h1 className="max-w-[1060px] text-[clamp(46px,6.4vw,126px)] font-semibold leading-[0.95] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
              <span data-services-title-line className="relative block overflow-hidden pb-[0.1em]">
                <span className="block">Des surfaces utiles,</span>
              </span>
              <span data-services-title-line className="relative block overflow-hidden pb-[0.1em]">
                <span className="block">
                  une énergie <span className="text-primary">valorisée</span>.
                </span>
              </span>
            </h1>
            <p
              data-services-copy
              className="mt-8 max-w-[760px] text-[clamp(19px,1.45vw,28px)] leading-[1.38] text-white/76"
            >
              Construction, rénovation, ombrières ou centrales au sol : Enervia
              accompagne les projets photovoltaïques qui s’intègrent vraiment au site,
              aux usages et aux contraintes techniques.
            </p>
          </div>

          <div className="grid gap-3">
            {highlights.map((highlight, index) => (
              <div
                data-services-highlight
                key={highlight}
                className="flex items-center gap-4 border-t border-white/18 py-4"
              >
                <span className="text-[14px] font-semibold text-primary">
                  0{index + 1}
                </span>
                <p className="text-[18px] font-medium text-white/78">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        data-services-grid
        className="relative overflow-hidden bg-mist px-[19px] py-[96px] text-cyprus md:px-[64px] md:py-[132px]"
      >
        <div className="mx-auto w-[1524px] max-w-full">
          <div className="grid gap-4 lg:grid-cols-2">
            {services.map((service, index) => (
              <Link
                data-service-card
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative min-h-[520px] overflow-hidden rounded-[18px] bg-cyprus text-white shadow-[0_28px_90px_rgba(11,33,49,0.16)]"
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  style={{ objectPosition: service.imagePosition }}
                />
                <div className="absolute inset-0 bg-cyprus/40 transition duration-500 group-hover:bg-cyprus/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-cyprus via-cyprus/54 to-transparent" />
                <div className="relative z-10 flex min-h-[520px] flex-col justify-end p-6 md:p-8">
                  <div className="mb-8 flex items-center justify-between border-b border-white/18 pb-4">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
                      {service.label}
                    </p>
                    <p className="text-[14px] font-semibold text-white/54">
                      0{index + 1}
                    </p>
                  </div>
                  <h2 className="max-w-[660px] text-[clamp(30px,3.2vw,54px)] font-semibold leading-[1] tracking-[-0.045em]">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-[620px] text-[17px] leading-[1.5] text-white/72">
                    {service.description}
                  </p>
                  <ul className="mt-7 grid gap-2">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-3 text-[15px] text-white/72">
                        <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex w-fit rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-cyprus transition group-hover:bg-primary group-hover:text-white">
                    Découvrir le service
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        kicker="Choisir la bonne solution"
        titleFirstLine="Chaque site mérite"
        titleSecondLine="son approche"
        titleHighlight="solaire"
        copy="Vous hésitez entre toiture, ombrière, bâtiment neuf ou panneaux au sol ? Enervia vous aide à cadrer la solution la plus cohérente."
        buttonLabel="Demander une étude"
      />
    </main>
  );
}
