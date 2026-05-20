"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import champsSolaires from "@/app/images/champs-solaires.webp";

const solutions = [
  {
    label: "Construction",
    href: "/services/construction-batiment-agricole-photovoltaique",
    title: "Bâtiments agricoles photovoltaïques",
    description:
      "Créer un bâtiment neuf pensé pour l'exploitation, dimensionné pour vos usages agricoles et valorisé par une toiture solaire.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "center",
    details: ["Bâtiment neuf", "Usage agricole", "Toiture solaire"],
  },
  {
    label: "Toitures",
    href: "/services/renovation-toiture-photovoltaique",
    title: "Rénovation de toiture agricole",
    description:
      "Sécuriser une couverture existante et transformer la toiture en surface de production photovoltaïque durable.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "62% center",
    details: ["Rénovation", "Couverture", "Photovoltaïque"],
  },
  {
    label: "Ombrière",
    href: "/services/ombriere-photovoltaique-agricole",
    title: "Ombrières agricoles productives",
    description:
      "Protéger les zones de circulation, de stationnement ou de stockage tout en produisant une énergie locale.",
    image: champsSolaires,
    imagePosition: "center 42%",
    details: ["Protection", "Structure", "Production"],
  },
  {
    label: "Panneaux au sol",
    href: "/services/panneaux-sol-photovoltaiques",
    title: "Centrales solaires au sol",
    description:
      "Valoriser un foncier adapté grâce à une implantation solaire étudiée selon le terrain et les contraintes d'exploitation.",
    image: champsSolaires,
    imagePosition: "center 68%",
    details: ["Foncier", "Implantation", "Énergie locale"],
  },
];

export default function HomeSolutionsSection() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 76%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        })
        .from("[data-solutions-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-solutions-title-line] > span",
          {
            yPercent: 105,
            duration: 0.74,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-solutions-copy]",
          {
            y: 22,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.32",
        );

      gsap.utils.toArray<HTMLElement>("[data-solution-panel]").forEach((panel) => {
        const image = panel.querySelector("[data-solution-image]");
        const reveals = panel.querySelectorAll("[data-solution-reveal]");
        const line = panel.querySelector("[data-solution-line]");

        gsap.fromTo(
          image,
          {
            scale: 1.16,
            yPercent: -5,
          },
          {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.from(reveals, {
          y: 54,
          opacity: 0,
          duration: 0.72,
          stagger: 0.075,
          ease: "power4.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 46%",
            once: true,
          },
        });

        gsap.fromTo(
          line,
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 60%",
              end: "bottom 70%",
              scrub: true,
            },
          },
        );
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="solutions"
      aria-labelledby="solutions-title"
      className="relative bg-cyprus text-white"
    >
      <div className="px-[19px] py-[112px] md:px-[64px] md:py-[140px]">
        <div className="mx-auto w-[1524px] max-w-full">
          <p
            data-solutions-eyebrow
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
          >
            Travaux photovoltaïques agricoles
          </p>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(420px,0.52fr)] lg:items-end">
            <h2
              id="solutions-title"
              className="text-[clamp(46px,6vw,116px)] leading-[0.96] tracking-[clamp(-0.5px,-0.035vw,-0.2px)]"
            >
              <span
                data-solutions-title-line
                className="relative block overflow-hidden pb-[0.08em]"
              >
                <span className="block">Choisir la bonne</span>
              </span>
              <span
                data-solutions-title-line
                className="relative block overflow-hidden pb-[0.08em]"
              >
                <span className="block">
                  surface <span className="text-primary">solaire</span>
                </span>
              </span>
            </h2>
            <p
              data-solutions-copy
              className="max-w-[560px] text-[clamp(19px,1.35vw,25px)] leading-[1.38] text-white/70"
            >
              Enervia intervient sur les surfaces qui structurent une
              exploitation : bâtiment neuf, toiture à rénover, ombrière ou
              foncier disponible.
            </p>
          </div>
        </div>
      </div>

      <div>
        {solutions.map((solution, index) => (
          <article
            data-solution-panel
            key={solution.label}
            className="sticky top-0 flex min-h-screen items-center overflow-hidden px-[19px] py-[104px] md:px-[64px]"
          >
            <div
              data-solution-image
              className="absolute inset-0 bg-cover will-change-transform"
              style={{
                backgroundImage: `url(${solution.image.src})`,
                backgroundPosition: solution.imagePosition,
              }}
            />
            <div className="absolute inset-0 bg-cyprus/52" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyprus/92 via-cyprus/48 to-cyprus/18" />
            <div className="absolute inset-0 bg-gradient-to-t from-cyprus/88 via-transparent to-cyprus/24" />

            <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(380px,0.42fr)] lg:items-end">
              <div>
                <p
                  data-solution-reveal
                  className="mb-8 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
                >
                  {solution.label}
                </p>
                <h3
                  data-solution-reveal
                  className="max-w-[980px] text-[clamp(48px,6.8vw,132px)] font-semibold leading-[0.92] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]"
                >
                  {solution.title}
                </h3>
                <div
                  data-solution-line
                  className="mt-10 h-px w-full max-w-[760px] origin-left scale-x-0 bg-white/36"
                />
              </div>

              <div className="lg:pb-3">
                <p
                  data-solution-reveal
                  className="text-[clamp(74px,9vw,150px)] font-semibold leading-none tracking-[-0.08em] text-primary"
                >
                  0{index + 1}
                </p>
                <p
                  data-solution-reveal
                  className="mt-6 max-w-[520px] text-[clamp(20px,1.55vw,30px)] leading-[1.34] text-white/78"
                >
                  {solution.description}
                </p>
                <ul
                  data-solution-reveal
                  className="mt-8 flex flex-wrap gap-2"
                >
                  {solution.details.map((detail) => (
                    <li
                      key={detail}
                      className="rounded-full border border-white/16 bg-white/10 px-4 py-2 text-[14px] font-medium text-white/82 backdrop-blur-md"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
                <a
                  data-solution-reveal
                  href={solution.href}
                  className="group relative mt-8 inline-flex h-12 items-center overflow-hidden rounded-full bg-primary px-6 text-[16px] font-semibold text-white shadow-[0_16px_42px_rgba(32,65,135,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-cyprus">
                    En savoir plus
                  </span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
