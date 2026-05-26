"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { constructionServiceFaqItems } from "./constructionServiceData";

export default function ConstructionServiceFaqSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = React.useState(0);
  const answerRefs = React.useRef<HTMLDivElement[]>([]);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 76%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from("[data-construction-faq-eyebrow]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-construction-faq-title-line] > span",
          { yPercent: 105, duration: 0.76, stagger: 0.08 },
          "-=0.14",
        )
        .from(
          "[data-construction-faq-copy]",
          { y: 22, opacity: 0, duration: 0.56 },
          "-=0.34",
        )
        .from(
          "[data-construction-faq-item]",
          { y: 34, opacity: 0, duration: 0.58, stagger: 0.07 },
          "-=0.22",
        );

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px)", () => {
        const trigger = ScrollTrigger.create({
          trigger: rootRef.current,
          start: "top top",
          end: "+=55%",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        });

        return () => trigger.kill();
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  React.useEffect(() => {
    answerRefs.current.forEach((answer, index) => {
      if (!answer) return;

      gsap.to(answer, {
        height: openIndex === index ? "auto" : 0,
        opacity: openIndex === index ? 1 : 0,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, [openIndex]);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-mist px-[19px] py-[112px] text-cyprus md:px-[64px] md:py-[120px]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(32,65,135,0.18)_0%,rgba(239,241,244,0.94)_36%,rgba(32,65,135,0.1)_100%)]" />
      <div className="absolute -right-[12vw] top-[8%] h-[620px] w-[620px] rounded-full bg-primary/28 blur-3xl" />
      <div className="absolute -left-[16vw] bottom-[-18%] h-[720px] w-[720px] rounded-full bg-primary/18 blur-3xl" />
      <div className="absolute inset-y-0 left-0 w-[38vw] bg-[linear-gradient(90deg,rgba(32,65,135,0.22),rgba(32,65,135,0.08)_52%,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(32,65,135,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(32,65,135,0.1)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />
      <div className="absolute inset-x-0 top-0 h-px bg-cyprus/10" />

      <div className="relative mx-auto grid w-[1524px] max-w-full gap-12 lg:grid-cols-[minmax(520px,0.56fr)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-[112px] lg:h-fit">
          <div>
            <p
              data-construction-faq-eyebrow
              className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-primary"
            >
              Questions fréquentes
            </p>
            <h2 className="max-w-[640px] text-[clamp(44px,4.8vw,88px)] font-semibold leading-[1.04] tracking-[clamp(-0.5px,-0.028vw,-0.2px)]">
              <span
                data-construction-faq-title-line
                className="relative block overflow-hidden pb-[0.18em] pr-[0.34em]"
              >
                <span className="block">Avant de lancer</span>
              </span>
              <span
                data-construction-faq-title-line
                className="relative block overflow-hidden pb-[0.18em] pr-[0.34em]"
              >
                <span className="block">
                  votre <span className="text-primary">construction</span>
                </span>
              </span>
            </h2>
            <p
              data-construction-faq-copy
              className="mt-7 max-w-[460px] text-[clamp(18px,1.25vw,23px)] leading-[1.42] text-cyprus/68"
            >
              Ces réponses cadrent les premières questions autour d'un bâtiment
              agricole photovoltaïque, d'un hangar agricole solaire ou d'une
              toiture productive.
            </p>
          </div>

          <div
            data-construction-faq-copy
            className="mt-10 grid max-w-[460px] grid-cols-3 gap-2"
          >
            {["Usage", "Toiture", "Projet"].map((item, index) => (
              <div
                key={item}
                className="rounded-[18px] border border-cyprus/10 bg-white p-4 shadow-[0_16px_50px_rgba(11,33,49,0.06)]"
              >
                <p className="text-[13px] font-semibold text-primary">
                  0{index + 1}
                </p>
                <p className="mt-4 text-[15px] font-medium text-cyprus/74">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {constructionServiceFaqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                data-construction-faq-item
                key={item.question}
                className="overflow-hidden rounded-[22px] border border-cyprus/10 bg-white shadow-[0_18px_56px_rgba(11,33,49,0.07)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`construction-faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-5 px-5 py-4 text-left md:px-6 md:py-5"
                >
                  <span className="flex gap-5">
                    <span className="mt-1 text-[14px] font-semibold text-primary">
                      0{index + 1}
                    </span>
                    <span className="text-[clamp(19px,1.45vw,25px)] font-semibold leading-[1.16] tracking-[-0.025em]">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={[
                      "grid size-8 shrink-0 place-items-center rounded-full border border-cyprus/10 bg-mist text-[20px] leading-none transition duration-300",
                      isOpen ? "rotate-45 bg-primary text-white" : "",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  id={`construction-faq-answer-${index}`}
                  ref={(element) => {
                    if (element) answerRefs.current[index] = element;
                  }}
                  className="h-0 overflow-hidden opacity-0"
                >
                  <p className="max-w-[780px] px-5 pb-5 pl-[60px] text-[16px] leading-[1.55] text-cyprus/68 md:px-6 md:pb-6 md:pl-[78px]">
                    {item.answer}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
