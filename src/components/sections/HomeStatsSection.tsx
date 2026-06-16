"use client";

import Image from "next/image";
import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import champsSolaires from "@/app/images/champs-solaires.webp";

const stats = [
  {
    id: "team",
    value: 40,
    suffix: "",
    label: "personnes mobilisées",
    description: "Une équipe terrain, technique et administrative au service des exploitants.",
  },
  {
    id: "projects",
    value: 600,
    suffix: "+",
    label: "permis de construire",
    description: "Enervia développe les dossiers administratifs et agricoles pour la bonne réalisation des permis de construire.",
  },
  {
    id: "buildings",
    value: 600,
    suffix: "+",
    label: "projets accompagnés",
    description: "Des hangars, stockages et espaces agricoles conçus pour vos activités.",
  },
  {
    id: "needs",
    value: 100,
    suffix: "%",
    label: "orienté besoins",
    description: "Des bâtiments pensés pour répondre aux usages de l’exploitation, valorisés par la production solaire.",
  },
];

export default function HomeStatsSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const ctaRef = React.useRef<HTMLAnchorElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      const statValues = gsap.utils.toArray<HTMLElement>("[data-stat-value]");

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
        .from("[data-stats-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-stats-title-line] > span",
          {
            yPercent: 105,
            duration: 0.74,
            stagger: 0.08,
          },
          "-=0.18",
        )
        .from(
          "[data-stats-copy]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.34",
        )
        .from(
          "[data-stats-cta]",
          {
            y: 22,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.38",
        )
        .from(
          "[data-stat-card]",
          {
            y: 42,
            opacity: 0,
            duration: 0.64,
            stagger: 0.08,
          },
          "-=0.26",
        )
        .add(() => {
          statValues.forEach((element) => {
            const target = Number(element.dataset.value || 0);
            const suffix = element.dataset.suffix || "";
            const counter = { value: 1 };

            gsap.to(counter, {
              value: target,
              duration: 1.65,
              ease: "power2.out",
              snap: { value: 1 },
              onUpdate: () => {
                element.textContent = `${counter.value}${suffix}`;
              },
            });
          });
        }, "-=0.44");

      const imageTween = gsap.fromTo(
        "[data-stats-image]",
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

      media.add("(min-width: 1280px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "+=55%",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        });

        return () => trigger.kill(true);
      });

      return () => {
        imageTween.scrollTrigger?.kill(true);
        imageTween.kill();
        media.revert();
      };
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
      className="relative isolate flex items-center overflow-hidden bg-cyprus px-[19px] py-[88px] md:px-[64px] md:py-[110px]"
    >
      <Image
        data-stats-image
        src={champsSolaires}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-cyprus/62" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cyprus/35 via-cyprus/10 to-cyprus/82" />

      <div className="mx-auto grid w-[1524px] max-w-full gap-12 xl:grid-cols-[minmax(0,0.82fr)_minmax(560px,1fr)] xl:items-end xl:gap-16">
        <div>
          <p
            data-stats-eyebrow
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/70"
          >
            Bâtiments agricoles photovoltaïques
          </p>
          <h2 className="text-white text-[clamp(42px,5.2vw,100px)] leading-[1.02] tracking-[clamp(-0.5px,-0.03vw,-0.2px)]">
            <span
              data-stats-title-line
              className="relative block overflow-hidden pb-[0.08em]"
            >
              <span className="block">Construire utile,</span>
            </span>
            <span
              data-stats-title-line
              className="relative block overflow-hidden pb-[0.08em]"
            >
              <span className="block">
                produire <span className="text-primary">durablement</span>
              </span>
            </span>
          </h2>
          <p
            data-stats-copy
            className="mt-7 max-w-[660px] text-[clamp(17px,1.1vw,22px)] leading-[1.35] text-white/78"
          >
            Enervia imagine des bâtiments agricoles qui répondent d&apos;abord aux
            usages de l&apos;exploitation, puis valorisent leur toiture par la
            production photovoltaïque.
          </p>
          <a
            ref={ctaRef}
            data-stats-cta
            href="#etude"
            className="group relative mt-9 inline-flex h-12 items-center overflow-hidden rounded-full bg-primary px-6 text-[16px] font-semibold text-white shadow-[0_16px_42px_rgba(32,65,135,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative z-10 transition-colors duration-300 group-hover:text-cyprus">
              Étude de faisabilité gratuite
            </span>
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((stat) => (
            <article
              data-stat-card
              key={stat.id}
              className="rounded-[18px] border border-white/18 bg-white/12 p-5 text-white shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-md md:p-6"
            >
              <p className="mb-5 text-[14px] font-medium uppercase tracking-[0.14em] text-white/58">
                {stat.label}
              </p>
              <p className="text-[clamp(46px,5vw,78px)] font-semibold leading-none tracking-[-0.04em]">
                <span
                  data-stat-value
                  data-value={stat.value}
                  data-suffix={stat.suffix}
                >
                  1{stat.suffix}
                </span>
              </p>
              <p className="mt-5 text-[clamp(14px,0.95vw,16px)] leading-[1.45] text-white/72">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
