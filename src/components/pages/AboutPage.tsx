"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImage from "@/app/images/batiment-agricole-photovoltaique.webp";
import fieldImage from "@/app/images/champs-solaires.webp";
import roofImage from "@/app/images/renovation-toiture.webp";
import logoEnerviaFull from "@/app/images/logo-enervia-full.webp";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

const identityCards = [
  {
    value: "ENERVIA",
    label: "Une marque dédiée aux projets photovoltaïques professionnels.",
  },
  {
    value: "360°",
    label: "Étude, conception, accompagnement et valorisation du projet.",
  },
  {
    value: "4",
    label: "Solutions clés : bâtiment, toiture, ombrière et panneaux au sol.",
  },
];

const commitments = [
  "Concevoir des projets utiles avant d'être visibles.",
  "Adapter chaque installation aux usages réels du site.",
  "Rendre les contraintes techniques plus lisibles pour les porteurs de projet.",
  "Construire une présence solaire cohérente, durable et exploitable.",
];

export default function AboutPage() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-about-logo]", {
          y: 18,
          opacity: 0,
          duration: 0.58,
        })
        .from(
          "[data-about-title-line] > span",
          {
            yPercent: 110,
            duration: 0.82,
            stagger: 0.08,
          },
          "-=0.2",
        )
        .from(
          "[data-about-copy], [data-about-cta]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
            stagger: 0.08,
          },
          "-=0.34",
        );

      gsap.from("[data-about-card]", {
        y: 44,
        opacity: 0,
        duration: 0.66,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-identity]",
          start: "top 72%",
          once: true,
        },
      });

      gsap.from("[data-about-image]", {
        clipPath: "inset(12% 12% 12% 12% round 22px)",
        scale: 1.06,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-method]",
          start: "top 70%",
          once: true,
        },
      });

      gsap.from("[data-about-commitment]", {
        x: -24,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-commitments]",
          start: "top 72%",
          once: true,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={rootRef} className="bg-mist text-cyprus">
      <section className="relative isolate flex min-h-screen items-end overflow-hidden px-[19px] pb-16 pt-[136px] text-white md:px-[64px] md:pb-20 md:pt-[160px]">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-30 size-full object-cover"
        />
        <div className="absolute inset-0 -z-20 bg-cyprus/58" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-cyprus via-cyprus/76 to-cyprus/18" />
        <div className="absolute inset-x-0 bottom-0 -z-20 h-2/3 bg-gradient-to-t from-cyprus to-transparent" />

        <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-end">
          <div>
            <Image
              data-about-logo
              src={logoEnerviaFull}
              alt="ENERVIA"
              priority
              className="mb-9 h-auto w-[180px] rounded-[14px] bg-white/92 px-4 py-3 shadow-[0_18px_54px_rgba(0,0,0,0.16)] md:w-[220px]"
            />
            <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62">
              À propos d&apos;ENERVIA
            </p>
            <h1 className="max-w-[1060px] text-[clamp(46px,6.4vw,122px)] font-semibold leading-[0.95] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
              <span data-about-title-line className="relative block overflow-hidden pb-[0.1em]">
                <span className="block">Faire du solaire</span>
              </span>
              <span data-about-title-line className="relative block overflow-hidden pb-[0.1em]">
                <span className="block">
                  un actif <span className="text-primary">utile</span>.
                </span>
              </span>
            </h1>
          </div>

          <div>
            <p data-about-copy className="text-[20px] leading-[1.5] text-white/72">
              ENERVIA accompagne les professionnels qui veulent transformer une
              toiture, un parking, un terrain ou un bâtiment en infrastructure
              photovoltaïque cohérente, exploitable et durable.
            </p>
            <Link
              data-about-cta
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-primary px-6 py-4 text-[16px] font-semibold text-white transition hover:bg-white hover:text-cyprus"
            >
              Parler de mon projet
            </Link>
          </div>
        </div>
      </section>

      <section
        data-about-identity
        className="relative overflow-hidden px-[19px] py-[92px] md:px-[64px] md:py-[128px]"
      >
        <div className="mx-auto w-[1320px] max-w-full">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
            <div>
              <p className="mb-5 text-[14px] font-semibold uppercase tracking-[0.2em] text-primary">
                Identité
              </p>
              <h2 className="max-w-[760px] text-[clamp(38px,5vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Une marque claire pour des projets solaires exigeants.
              </h2>
            </div>
            <p className="max-w-[720px] text-[20px] leading-[1.55] text-cyprus/66">
              L&apos;ambition d&apos;ENERVIA est simple : rendre les projets
              photovoltaïques plus lisibles, mieux cadrés et mieux intégrés.
              Chaque solution doit répondre à un usage concret, à une contrainte
              technique et à une logique de valorisation long terme.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {identityCards.map((card) => (
              <article
                data-about-card
                key={card.value}
                className="min-h-[230px] rounded-[18px] border border-cyprus/10 bg-white p-6 shadow-[0_22px_70px_rgba(11,33,49,0.08)]"
              >
                <p className="text-[clamp(42px,4.8vw,82px)] font-semibold leading-none tracking-[-0.055em] text-primary">
                  {card.value}
                </p>
                <p className="mt-8 text-[18px] leading-[1.45] text-cyprus/66">
                  {card.label}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        data-about-method
        className="bg-cyprus px-[19px] py-[92px] text-white md:px-[64px] md:py-[132px]"
      >
        <div className="mx-auto grid w-[1320px] max-w-full gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[560px] overflow-hidden rounded-[18px]">
            <Image
              data-about-image
              src={fieldImage}
              alt="Installation photovoltaïque au sol accompagnée par Enervia"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyprus/70 via-transparent to-transparent" />
          </div>

          <div>
            <p className="mb-5 text-[14px] font-semibold uppercase tracking-[0.2em] text-primary">
              Méthode
            </p>
            <h2 className="max-w-[760px] text-[clamp(38px,5vw,82px)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Cadrer avant de construire.
            </h2>
            <p className="mt-7 max-w-[720px] text-[20px] leading-[1.55] text-white/68">
              Un bon projet photovoltaïque ne commence pas par des panneaux. Il
              commence par une lecture du site : surface disponible, usage du
              bâtiment, contraintes de toiture, accès, raccordement, ombrage,
              calendrier et modèle de valorisation.
            </p>
            <p className="mt-5 max-w-[720px] text-[20px] leading-[1.55] text-white/68">
              C&apos;est cette lecture qui permet à ENERVIA de recommander la
              solution adaptée : bâtiment agricole photovoltaïque, rénovation de
              toiture, ombrière photovoltaïque ou centrale solaire au sol.
            </p>
          </div>
        </div>
      </section>

      <section
        data-about-commitments
        className="relative overflow-hidden px-[19px] py-[92px] md:px-[64px] md:py-[128px]"
      >
        <Image
          src={roofImage}
          alt=""
          fill
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-mist/90" />

        <div className="mx-auto grid w-[1320px] max-w-full gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-[14px] font-semibold uppercase tracking-[0.2em] text-primary">
              Engagements
            </p>
            <h2 className="max-w-[620px] text-[clamp(38px,5vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Ce que nous défendons.
            </h2>
          </div>

          <div className="grid gap-3">
            {commitments.map((commitment, index) => (
              <div
                data-about-commitment
                key={commitment}
                className="grid gap-4 rounded-[18px] border border-cyprus/10 bg-white/82 p-5 shadow-[0_22px_70px_rgba(11,33,49,0.08)] backdrop-blur-md md:grid-cols-[72px_1fr] md:items-center"
              >
                <span className="text-[16px] font-semibold text-primary">
                  0{index + 1}
                </span>
                <p className="text-[22px] font-medium leading-[1.25] text-cyprus">
                  {commitment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection
        kicker="Construire avec ENERVIA"
        titleFirstLine="Un projet solaire"
        titleSecondLine="bien cadré"
        titleHighlight="commence ici"
        copy="Bâtiment, toiture, parking ou foncier : échangeons sur la surface à valoriser et sur le modèle le plus cohérent pour votre site."
        buttonLabel="Demander une étude"
      />
    </main>
  );
}
