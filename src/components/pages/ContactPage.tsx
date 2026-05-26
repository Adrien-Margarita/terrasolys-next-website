"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";

const projectTypes = [
  "Construction",
  "Rénovation toiture",
  "Ombrière",
  "Panneaux au sol",
  "Autre",
];

const contactSteps = [
  {
    title: "Qualifier le besoin",
    text: "Usage du bâtiment, contraintes agricoles, surface disponible, accès et localisation.",
  },
  {
    title: "Vérifier le potentiel",
    text: "Orientation, raccordement, faisabilité technique et cohérence avec votre exploitation.",
  },
  {
    title: "Cadrer la suite",
    text: "Un échange clair pour savoir si le projet mérite une étude plus complète.",
  },
];

const contactFacts = [
  { value: "01", label: "Bâtiment agricole" },
  { value: "02", label: "Surface solaire" },
  { value: "03", label: "Étude projet" },
];

export default function ContactPage() {
  const rootRef = React.useRef<HTMLElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-contact-kicker]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-contact-title-line] > span",
          {
            yPercent: 105,
            duration: 0.78,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-contact-copy]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
            stagger: 0.06,
          },
          "-=0.32",
        )
        .from(
          "[data-contact-form]",
          {
            y: 46,
            opacity: 0,
            scale: 0.98,
            duration: 0.72,
          },
          "-=0.34",
        );

      gsap.fromTo(
        "[data-contact-video]",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.12,
          yPercent: -5,
        },
        {
          scale: 1,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-contact-method]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.from("[data-contact-step]", {
        y: 52,
        opacity: 0,
        duration: 0.66,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-contact-method]",
          start: "top 70%",
          once: true,
        },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: "[data-contact-method]",
            start: "top 68%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        })
        .from("[data-contact-method-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-contact-method-title-line] > span",
          {
            yPercent: 105,
            duration: 0.76,
            stagger: 0.08,
          },
          "-=0.12",
        )
        .from(
          "[data-contact-method-visual]",
          {
            y: 46,
            opacity: 0,
            scale: 0.97,
            duration: 0.68,
          },
          "-=0.38",
        );
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={rootRef} className="bg-cyprus text-white">
      <section className="relative min-h-screen overflow-hidden px-[19px] pb-[64px] pt-[132px] md:px-[64px] md:pb-[84px] md:pt-[156px]">
        <video
          data-contact-video
          src="/videos/enervia.mp4"
          muted
          autoPlay
          playsInline
          loop
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-cyprus/54" />
        <div className="absolute inset-0 bg-gradient-to-r from-cyprus via-cyprus/78 to-cyprus/24" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-cyprus to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(108,141,214,0.32)_0%,transparent_34%,rgba(255,255,255,0.08)_70%,transparent_100%)]" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-220px)] w-[1524px] max-w-full gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(560px,0.62fr)] lg:items-center lg:gap-16 xl:gap-24">
          <div className="max-w-[980px]">
            <p
              data-contact-kicker
              className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/68"
            >
              Contact Enervia
            </p>
            <h1 className="text-[clamp(52px,7.2vw,146px)] font-semibold leading-[1.01] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
              <span
                data-contact-title-line
                className="relative block overflow-hidden pb-[0.16em]"
              >
                <span className="block">Parlons de votre</span>
              </span>
              <span
                data-contact-title-line
                className="relative block overflow-hidden pb-[0.16em]"
              >
                <span className="block">
                  projet <span className="text-primary">agricole</span>
                </span>
              </span>
            </h1>
            <p
              data-contact-copy
              className="mt-8 max-w-[760px] text-[clamp(20px,1.55vw,30px)] leading-[1.38] text-white/76"
            >
              Un projet de bâtiment, de toiture ou de surface photovoltaïque se
              décide avec les bonnes données. Envoyez les premières
              informations, Enervia vous aide à clarifier la suite.
            </p>

            <div
              data-contact-copy
              className="mt-10 grid max-w-[720px] gap-3 sm:grid-cols-3"
            >
              {contactFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-t border-white/22 pt-4"
                >
                  <p className="text-[14px] font-semibold text-primary">
                    {fact.value}
                  </p>
                  <p className="mt-3 text-[16px] font-medium text-white/78">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            data-contact-form
            onSubmit={(event) => event.preventDefault()}
            className="relative box-border w-full overflow-hidden rounded-[18px] bg-white p-6 text-cyprus shadow-[0_34px_100px_rgba(0,0,0,0.28)] md:p-9 lg:justify-self-end lg:p-10 xl:p-12"
          >
            <div className="absolute inset-x-0 top-0 h-2 bg-primary" />
            <div className="mb-8 border-b border-cyprus/10 pb-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">
                Demande d'étude
              </p>
              <h2 className="mt-4 max-w-[520px] text-[clamp(30px,2.6vw,48px)] font-semibold leading-[1] tracking-[-0.045em]">
                Dites-nous où commence le projet.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 md:gap-x-7 md:gap-y-6">
              <label className="grid gap-2">
                <span className="text-[14px] font-semibold text-cyprus/70">Nom</span>
                <input
                  name="name"
                  type="text"
                  className="h-[52px] min-h-[52px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-[14px] font-semibold text-cyprus/70">Téléphone</span>
                <input
                  name="phone"
                  type="tel"
                  className="h-[52px] min-h-[52px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                />
              </label>
              <label className="grid gap-2 md:col-span-2">
                <span className="text-[14px] font-semibold text-cyprus/70">Email</span>
                <input
                  name="email"
                  type="email"
                  className="h-[52px] min-h-[52px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                />
              </label>
              <label className="grid gap-2 md:col-span-2">
                <span className="text-[14px] font-semibold text-cyprus/70">Type de projet</span>
                <select
                  name="projectType"
                  className="h-[52px] min-h-[52px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Sélectionner
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 md:col-span-2">
                <span className="text-[14px] font-semibold text-cyprus/70">Message</span>
                <textarea
                  name="message"
                  rows={6}
                  className="resize-none rounded-[10px] border border-cyprus/10 bg-mist px-4 py-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                  placeholder="Localisation, surface, bâtiment existant ou à construire, contraintes particulières..."
                />
              </label>
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-cyprus/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[330px] text-[14px] leading-[1.45] text-cyprus/54">
                Les informations transmises servent uniquement à qualifier la
                faisabilité de votre demande.
              </p>
              <button
                type="submit"
                className="group relative inline-flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cyprus px-6 text-[16px] font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="relative">Envoyer ma demande</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      <section
        data-contact-method
        className="relative overflow-hidden bg-mist px-[19px] py-[96px] text-cyprus md:px-[64px] md:py-[130px]"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-cyprus/10" />
        <div className="mx-auto grid w-[1524px] max-w-full gap-12 lg:grid-cols-[minmax(360px,0.46fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
          <div
            data-contact-method-visual
            className="relative min-h-[520px] overflow-hidden rounded-[18px] bg-cyprus"
          >
            <div
              ref={imageRef}
              className="absolute inset-0 bg-cover bg-center opacity-80 will-change-transform"
              style={{ backgroundImage: `url(${batimentAgricolePhotovoltaique.src})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyprus/88 via-cyprus/16 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
              <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-primary">
                Premier échange
              </p>
              <p className="mt-4 max-w-[420px] text-[clamp(28px,3vw,48px)] font-semibold leading-[1] tracking-[-0.045em]">
                Un projet clair commence par un terrain bien compris.
              </p>
            </div>
          </div>

          <div>
            <p
              data-contact-method-eyebrow
              className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-primary"
            >
              Méthode
            </p>
            <h2 className="max-w-[980px] text-[clamp(42px,5.2vw,92px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              <span
                data-contact-method-title-line
                className="relative block overflow-hidden pb-[0.1em]"
              >
                <span className="block">Une prise de contact</span>
              </span>
              <span
                data-contact-method-title-line
                className="relative block overflow-hidden pb-[0.1em]"
              >
                <span className="block">
                  orientée <span className="text-primary">décision</span>.
                </span>
              </span>
            </h2>
            <div className="mt-10 grid gap-4">
              {contactSteps.map((step, index) => (
                <article
                  data-contact-step
                  key={step.title}
                  className="grid gap-5 border-t border-cyprus/14 py-6 md:grid-cols-[96px_minmax(0,1fr)]"
                >
                  <p className="text-[42px] font-semibold leading-none tracking-[-0.08em] text-primary">
                    0{index + 1}
                  </p>
                  <div>
                    <h3 className="text-[clamp(25px,2vw,36px)] font-semibold leading-[1.05] tracking-[-0.035em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[720px] text-[17px] leading-[1.5] text-cyprus/66">
                      {step.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
