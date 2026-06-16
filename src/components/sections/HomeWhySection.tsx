"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";

const reasons = [
  {
    kicker: "Usage agricole",
    title: "Le bâtiment reste d'abord un outil de travail.",
    text: "Chaque projet part de vos contraintes : stockage, élevage, circulation, matériel, accès et organisation quotidienne.",
  },
  {
    kicker: "Valeur énergétique",
    title: "La toiture devient un actif productif.",
    text: "Le solaire est intégré au projet pour valoriser la surface disponible sans faire passer l'usage agricole au second plan.",
  },
  {
    kicker: "Accompagnement",
    title: "Une trajectoire claire, de l'étude à la mise en service.",
    text: "Enervia structure les étapes techniques, administratives et opérationnelles pour faire avancer le projet avec lisibilité.",
  },
];

const signals = ["Usage", "Énergie", "Suivi"];

export default function HomeWhySection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const cardsViewportRef = React.useRef<HTMLDivElement>(null);
  const cardsTrackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      const panels = gsap.utils.toArray<HTMLElement>("[data-why-panel]");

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
        .from("[data-why-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-why-title-line] > span",
          {
            yPercent: 105,
            duration: 0.76,
            stagger: 0.08,
          },
          "-=0.16",
        )
        .from(
          "[data-why-support]",
          {
            y: 22,
            opacity: 0,
            duration: 0.56,
            stagger: 0.06,
          },
          "-=0.32",
        );

      media.add("(min-width: 1280px)", () => {
        const root = rootRef.current;
        const viewport = cardsViewportRef.current;
        if (!root || !viewport) return undefined;

        const scrollLength = () => window.innerHeight * 3.4;
        const step = 1.12;
        const startHold = 0.28;
        const endHold = 0.38;

        gsap.set(panels, {
          autoAlpha: 0,
          yPercent: 18,
          scale: 0.98,
        });
        gsap.set(panels[0], {
          autoAlpha: 1,
          yPercent: 0,
          scale: 1,
        });
        gsap.set("[data-why-reveal]", {
          y: 36,
          opacity: 0,
        });
        gsap.set("[data-why-marker]", {
          scaleX: 0,
          transformOrigin: "left center",
        });
        gsap.set(panels[0].querySelectorAll("[data-why-reveal]"), {
          y: 0,
          opacity: 1,
        });
        gsap.set(panels[0].querySelector("[data-why-marker]"), {
          scaleX: 1,
        });

        const sequence = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${scrollLength()}`,
            scrub: 0.38,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: "labels",
              duration: { min: 0.18, max: 0.34 },
              delay: 0.03,
              ease: "power2.out",
              inertia: false,
            },
          },
        });

        sequence.to(
          {},
          {
            duration: startHold,
          },
          0,
        );

        panels.forEach((panel, index) => {
          const at = startHold + index * step;
          const content = panel.querySelectorAll("[data-why-reveal]");
          const marker = panel.querySelector("[data-why-marker]");

          sequence.addLabel(`card-${index}`, index === 0 ? 0.05 : at + 0.12);

          if (index > 0) {
            const previousPanel = panels[index - 1];

            sequence
              .to(
                previousPanel,
                {
                  autoAlpha: 0,
                  yPercent: -14,
                  scale: 0.98,
                  duration: 0.32,
                  ease: "power3.inOut",
                },
                at - 0.08,
              )
              .fromTo(
                panel,
                {
                  autoAlpha: 0,
                  yPercent: 18,
                  scale: 0.98,
                },
                {
                  autoAlpha: 1,
                  yPercent: 0,
                  scale: 1,
                  duration: 0.38,
                  ease: "power3.out",
                },
                at,
              );
          }

          sequence.to(
            imageRef.current,
            {
              scale: 1 + index * 0.035,
              yPercent: index * 2,
              duration: 0.46,
              ease: "none",
            },
            at,
          );

          if (index > 0) {
            sequence
              .to(
                content,
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.34,
                  stagger: 0.04,
                  ease: "power3.out",
                },
                at + 0.06,
              )
              .to(
                marker,
                {
                  scaleX: 1,
                  duration: 0.42,
                  ease: "power2.out",
                },
                at + 0.12,
              );
          }

          sequence.to({}, { duration: 0.28 }, at + 0.46);
        });

        sequence.to({}, { duration: endHold });

        const progressTween = gsap.to(progressRef.current, {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${scrollLength()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        ScrollTrigger.refresh();

        return () => {
          sequence.scrollTrigger?.kill(true);
          progressTween.scrollTrigger?.kill(true);
          sequence.kill();
          progressTween.kill();
        };
      });

      media.add("(max-width: 1279px)", () => {
        panels.forEach((panel, index) => {
          const content = panel.querySelectorAll("[data-why-reveal]");
          const marker = panel.querySelector("[data-why-marker]");

          gsap.fromTo(
            panel,
            {
              opacity: 0.18,
              scale: 0.94,
              y: 80,
            },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 78%",
                end: "top 42%",
                scrub: 0.55,
              },
            },
          );

          gsap.from(content, {
            y: 42,
            opacity: 0,
            duration: 0.62,
            stagger: 0.075,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 60%",
              once: true,
            },
          });

          gsap.fromTo(
            marker,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              transformOrigin: "left center",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top 66%",
                end: "bottom 68%",
                scrub: true,
              },
            },
          );

          gsap.to(imageRef.current, {
            scale: 1 + index * 0.035,
            yPercent: index * 2,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="pourquoi-enervia"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-cyprus min-h-screen px-[19px] py-[112px] text-white md:px-[64px] md:py-[140px] xl:flex xl:min-h-screen xl:items-center xl:pb-[72px] xl:pt-[120px]"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 bg-cover bg-center opacity-30 will-change-transform"
        style={{ backgroundImage: `url(${batimentAgricolePhotovoltaique.src})` }}
      />
      <div className="absolute inset-0 bg-cyprus/76" />
      <div className="absolute inset-0 bg-gradient-to-b from-cyprus via-cyprus/72 to-cyprus" />

      <div className="relative mx-auto grid w-[1524px] max-w-full gap-12 xl:grid-cols-[minmax(320px,0.46fr)_minmax(0,1fr)] xl:items-center xl:gap-20">
        <div className="xl:h-[calc(100vh-192px)]">
          <p
            data-why-eyebrow
            className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62"
          >
            Pourquoi Enervia
          </p>
          <h2
            id="why-title"
            className="text-[clamp(46px,5.8vw,108px)] font-semibold leading-[0.96] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]"
          >
            <span
              data-why-title-line
              className="relative block pb-[0.16em]"
            >
              <span className="block w-max max-w-none pr-[0.18em]">Construire</span>
            </span>
            <span
              data-why-title-line
              className="relative block overflow-hidden pb-[0.16em]"
            >
              <span className="block">
                avec du <span className="text-primary">sens</span>
              </span>
            </span>
          </h2>

          <p
            data-why-support
            className="mt-7 max-w-[440px] text-[clamp(18px,1.25vw,23px)] leading-[1.42] text-white/68"
          >
            Enervia conçoit des projets solaires qui respectent la réalité du
            terrain agricole : les bâtiments doivent servir l&apos;exploitation avant
            de produire.
          </p>

          <div
            data-why-support
            className="mt-9 grid max-w-[420px] grid-cols-3 gap-2"
          >
            {signals.map((signal, index) => (
              <div
                key={signal}
                className="rounded-[18px] border border-white/12 bg-white/8 p-4 backdrop-blur-md"
              >
                <p className="text-[13px] font-semibold text-primary">
                  0{index + 1}
                </p>
                <p className="mt-4 text-[15px] font-medium text-white/78">
                  {signal}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 hidden h-40 w-px overflow-hidden bg-white/18 xl:block">
            <div ref={progressRef} className="h-full w-full origin-top scale-y-0 bg-primary" />
          </div>
        </div>

        <div
          ref={cardsViewportRef}
          className="overflow-visible xl:h-[calc(100vh-192px)] xl:overflow-hidden"
        >
          <div ref={cardsTrackRef} className="grid gap-5 xl:relative xl:h-full">
            {reasons.map((reason, index) => (
              <article
                data-why-panel
                key={reason.kicker}
                className="relative overflow-hidden rounded-[28px] border border-white/14 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-md md:p-9 xl:absolute xl:inset-0 xl:flex xl:flex-col xl:justify-center"
              >
                <div className="absolute right-6 top-5 text-[96px] font-semibold leading-none tracking-[-0.08em] text-white/[0.04] md:text-[140px]">
                  0{index + 1}
                </div>
                <div className="relative z-10">
                  <p
                    data-why-reveal
                    className="mb-7 text-[14px] font-semibold uppercase tracking-[0.16em] text-primary"
                  >
                    {reason.kicker}
                  </p>
                  <h3
                    data-why-reveal
                    className="max-w-[900px] text-[clamp(34px,4.5vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]"
                  >
                    {reason.title}
                  </h3>
                  <div
                    data-why-marker
                    className="mt-8 h-px w-full origin-left scale-x-0 bg-white/28"
                  />
                  <p
                    data-why-reveal
                    className="mt-8 max-w-[760px] text-[clamp(18px,1.35vw,25px)] leading-[1.45] text-white/70"
                  >
                    {reason.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
