"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole.webp";
import champsSolaires from "@/app/images/champs-solaires.webp";
import ombrieresPhotovoltaique from "@/app/images/ombrieres-photovoltaique.webp";
import renovationToiture from "@/app/images/renovation-toiture.webp";

const solutions = [
  {
    label: "Construction",
    href: "/services/construction-batiment-agricole-photovoltaique",
    title: "Bâtiments agricoles photovoltaïques",
    description:
      "Créer un bâtiment neuf pensé pour l'exploitation, dimensionné pour vos usages agricoles et valorisé par une toiture solaire.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "bottom",
    details: ["Bâtiment neuf", "Usage agricole", "Toiture solaire"],
  },
  {
    label: "Toitures",
    href: "/services/renovation-toiture-photovoltaique",
    title: "Rénovation de toiture",
    description:
      "Sécuriser une couverture existante et transformer la toiture en surface de production photovoltaïque durable.",
    image: renovationToiture,
    imagePosition: "62% center",
    details: ["Rénovation", "Couverture", "Photovoltaïque"],
  },
  {
    label: "Ombrière",
    href: "/services/ombriere-photovoltaique",
    title: "Ombrières photovoltaïques",
    description:
      "Couvrir parkings, zones de circulation, aires de stockage ou espaces agricoles tout en produisant une énergie locale.",
    image: ombrieresPhotovoltaique,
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
  const panelsRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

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

      media.add("(max-width: 1279px)", () => {
        const panelTriggers: ScrollTrigger[] = [];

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

          panelTriggers.push(
            ...ScrollTrigger.getAll().filter((trigger) => trigger.trigger === panel),
          );
        });

        return () => panelTriggers.forEach((trigger) => trigger.kill());
      });

      media.add("(min-width: 1280px)", () => {
        if (!panelsRef.current) return undefined;

        const panels = gsap.utils.toArray<HTMLElement>("[data-solution-panel]");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: panelsRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * (solutions.length - 1) * 1.75}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: "labels",
              duration: { min: 0.32, max: 0.62 },
              delay: 0.12,
              ease: "power2.out",
              inertia: false,
            },
          },
        });

        panels.forEach((panel, index) => {
          const image = panel.querySelector("[data-solution-image]");
          const reveals = panel.querySelectorAll("[data-solution-reveal]");
          const line = panel.querySelector("[data-solution-line]");

          gsap.set(panel, {
            autoAlpha: index === 0 ? 1 : 0,
            yPercent: index === 0 ? 0 : 100,
            zIndex: index + 1,
          });
          gsap.set(image, {
            scale: index === 0 ? 1 : 1.12,
            yPercent: index === 0 ? 0 : -3,
          });
          gsap.set(reveals, {
            autoAlpha: index === 0 ? 1 : 0,
            y: index === 0 ? 0 : 42,
          });
          gsap.set(line, {
            scaleX: index === 0 ? 1 : 0,
            transformOrigin: "left center",
          });
        });

        timeline.addLabel("panel-0").to({}, { duration: 1.25 });

        panels.slice(1).forEach((panel, index) => {
          const previousPanel = panels[index];
          const image = panel.querySelector("[data-solution-image]");
          const reveals = panel.querySelectorAll("[data-solution-reveal]");
          const line = panel.querySelector("[data-solution-line]");

          timeline
            .to(
              previousPanel,
              {
                yPercent: -18,
                autoAlpha: 0,
                duration: 0.72,
                ease: "power3.inOut",
              },
              ">",
            )
            .fromTo(
              panel,
              {
                yPercent: 100,
                autoAlpha: 1,
              },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.72,
                ease: "power3.inOut",
              },
              "<",
            )
            .fromTo(
              image,
              {
                scale: 1.14,
                yPercent: -4,
              },
              {
                scale: 1,
                yPercent: 0,
                duration: 0.96,
                ease: "power2.out",
              },
              "<",
            )
            .to(
              reveals,
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.46,
                stagger: 0.045,
                ease: "power3.out",
              },
              "<0.26",
            )
            .to(
              line,
              {
                scaleX: 1,
                duration: 0.44,
                ease: "power2.out",
              },
              "<0.14",
            )
            .addLabel(`panel-${index + 1}`)
            .to({}, { duration: index === panels.length - 2 ? 0.72 : 0.38 });
        });

        return () => {
          timeline.scrollTrigger?.kill(true);
          timeline.kill();
        };
      });

      return () => media.revert();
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
      <div className="px-[19px] py-[88px] md:px-[44px] md:py-[112px] xl:px-[64px] xl:py-[140px]">
        <div className="mx-auto w-[1524px] max-w-full">
          <p
            data-solutions-eyebrow
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
          >
            Travaux photovoltaïques agricoles
          </p>
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.88fr)_minmax(420px,0.52fr)] xl:items-end">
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

      <div ref={panelsRef} className="grid gap-4 px-[19px] pb-[88px] md:px-[44px] md:pb-[112px] xl:relative xl:block xl:h-screen xl:overflow-hidden xl:px-0 xl:pb-0">
        {solutions.map((solution, index) => (
          <article
            data-solution-panel
            key={solution.label}
            className="relative flex min-h-[620px] items-center overflow-hidden rounded-[22px] px-5 py-10 md:min-h-[560px] md:px-8 md:py-12 xl:absolute xl:inset-0 xl:min-h-screen xl:rounded-none xl:px-[64px] xl:py-[96px]"
          >
            <div
              data-solution-image
              className="absolute -inset-px bg-cover will-change-transform"
              style={{
                backgroundImage: `url(${solution.image.src})`,
                backgroundPosition: solution.imagePosition,
              }}
            />
            <div className="absolute -inset-px bg-cyprus/52" />
            <div className="absolute -inset-px bg-gradient-to-r from-cyprus/94 via-cyprus/52 to-cyprus/20" />
            <div className="absolute -inset-px bg-gradient-to-t from-cyprus/90 via-transparent to-cyprus/26" />

            <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-8 md:gap-10 xl:grid-cols-[minmax(0,0.78fr)_minmax(380px,0.42fr)] xl:items-end">
              <div>
                <p
                  data-solution-reveal
                  className="mb-5 text-[14px] font-medium uppercase tracking-[0.2em] text-white/62 md:mb-8 md:text-[15px]"
                >
                  {solution.label}
                </p>
                <h3
                  data-solution-reveal
                  className="max-w-[980px] text-[clamp(38px,10vw,94px)] font-semibold leading-[0.96] tracking-[clamp(-0.45px,-0.035vw,-0.18px)] xl:text-[clamp(48px,6.8vw,132px)] xl:leading-[0.92]"
                >
                  {solution.title}
                </h3>
                <div
                  data-solution-line
                  className="mt-7 h-px w-full max-w-[760px] origin-left scale-x-0 bg-white/36 md:mt-10"
                />
              </div>

              <div className="xl:pb-3">
                <p
                  data-solution-reveal
                  className="text-[clamp(58px,15vw,120px)] font-semibold leading-none tracking-[-0.08em] text-primary xl:text-[clamp(74px,9vw,150px)]"
                >
                  0{index + 1}
                </p>
                <p
                  data-solution-reveal
                  className="mt-4 max-w-[520px] text-[clamp(18px,4.8vw,26px)] leading-[1.34] text-white/78 md:mt-6 xl:text-[clamp(20px,1.55vw,30px)]"
                >
                  {solution.description}
                </p>
                <ul
                  data-solution-reveal
                  className="mt-6 flex flex-wrap gap-2 md:mt-8"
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
                  className="group relative mt-6 inline-flex h-12 items-center overflow-hidden rounded-full bg-primary px-6 text-[16px] font-semibold text-white shadow-[0_16px_42px_rgba(32,65,135,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:mt-8"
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
