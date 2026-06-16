"use client";

import Image from "next/image";
import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logoEnerviaFull from "@/app/images/logo-enervia-full.webp";

type ServiceFaqItem = {
  question: string;
  answer: string;
};

type ServiceFaqSectionProps = {
  titleSecondLine: string;
  description: string;
  chips?: string[];
  items: ServiceFaqItem[];
  animationKey: string;
};

export default function ServiceFaqSection({
  titleSecondLine,
  description,
  chips = [],
  items,
  animationKey,
}: ServiceFaqSectionProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = React.useState(0);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 76%", once: true },
          defaults: { ease: "power3.out" },
        })
        .from(`[data-${animationKey}-faq-eyebrow]`, {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          `[data-${animationKey}-faq-title-line] > span`,
          { yPercent: 105, duration: 0.76, stagger: 0.08 },
          "-=0.14",
        )
        .from(
          `[data-${animationKey}-faq-copy]`,
          { y: 22, opacity: 0, duration: 0.56 },
          "-=0.34",
        )
        .from(
          `[data-${animationKey}-faq-item]`,
          { y: 34, opacity: 0, duration: 0.58, stagger: 0.07 },
          "-=0.22",
        );

      const media = gsap.matchMedia();
      media.add("(min-width: 1280px)", () => {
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
  }, [animationKey]);

  return (
    <section
      ref={rootRef}
      id="faq"
      className="relative flex min-h-screen items-center overflow-hidden bg-mist px-[19px] py-[88px] text-cyprus md:px-[44px] md:py-[92px] xl:px-[64px]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(32,65,135,0.18)_0%,rgba(239,241,244,0.94)_36%,rgba(32,65,135,0.1)_100%)]" />
      <div className="absolute -right-[12vw] top-[8%] h-[620px] w-[620px] rounded-full bg-primary/28 blur-3xl" />
      <div className="absolute -left-[16vw] bottom-[-18%] h-[720px] w-[720px] rounded-full bg-primary/18 blur-3xl" />
      <div className="absolute inset-y-0 left-0 w-[38vw] bg-[linear-gradient(90deg,rgba(32,65,135,0.22),rgba(32,65,135,0.08)_52%,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(32,65,135,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(32,65,135,0.1)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />
      <div className="absolute inset-x-0 top-0 h-px bg-cyprus/10" />

      <div className="relative mx-auto grid w-[1524px] max-w-full gap-9 xl:grid-cols-[minmax(500px,0.52fr)_minmax(0,1fr)] xl:gap-12">
        <div className="xl:sticky xl:top-[112px] xl:h-fit">
          <div>
            <p
              data-service-faq-eyebrow
              {...{ [`data-${animationKey}-faq-eyebrow`]: true }}
              className="mb-4 text-[14px] font-medium uppercase tracking-[0.2em] text-primary"
            >
              Questions fréquentes
            </p>
            <h2 className="max-w-[610px] text-[clamp(40px,4.25vw,76px)] font-semibold leading-[1.04] tracking-[clamp(-0.5px,-0.026vw,-0.2px)]">
              <span
                data-service-faq-title-line
                {...{ [`data-${animationKey}-faq-title-line`]: true }}
                className="relative block overflow-hidden pb-[0.14em] pr-[0.34em]"
              >
                <span className="block">Avant de lancer</span>
              </span>
              <span
                data-service-faq-title-line
                {...{ [`data-${animationKey}-faq-title-line`]: true }}
                className="relative block overflow-hidden pb-[0.14em] pr-[0.34em]"
              >
                <span className="block">
                  votre <span className="text-primary">{titleSecondLine}</span>
                </span>
              </span>
            </h2>
            <p
              data-service-faq-copy
              {...{ [`data-${animationKey}-faq-copy`]: true }}
              className="mt-5 max-w-[430px] text-[clamp(17px,1.1vw,20px)] leading-[1.38] text-cyprus/68"
            >
              {description}
            </p>
            {chips.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-cyprus/10 bg-white px-4 py-2 text-[14px] font-semibold text-cyprus/64 shadow-[0_12px_34px_rgba(11,33,49,0.06)]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-4 flex justify-center">
              <div className="flex h-[128px] w-[128px] items-center justify-center rounded-full bg-white/10 p-2 shadow-[0_10px_30px_rgba(11,33,49,0.12)]">
                <Image
                  src={logoEnerviaFull}
                  alt="Enervia"
                  className="h-full w-full object-contain rounded-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `${animationKey}-faq-answer-${index}`;

            return (
              <article
                key={`${animationKey}-${index}-${item.question}`}
                data-service-faq-item
                {...{ [`data-${animationKey}-faq-item`]: true }}
                className="overflow-hidden rounded-[18px] border border-cyprus/10 bg-white shadow-[0_18px_56px_rgba(11,33,49,0.07)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left md:gap-4 md:px-5 md:py-3.5"
                >
                  <span className="flex min-w-0 gap-3 md:gap-5">
                    <span className="mt-1 text-[13px] font-semibold text-primary">
                      0{index + 1}
                    </span>
                    <span className="text-[clamp(17px,4.5vw,22px)] font-semibold leading-[1.16] tracking-[-0.025em]">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={[
                      "grid size-7 shrink-0 place-items-center rounded-full border border-cyprus/10 bg-mist text-[18px] leading-none transition duration-300",
                      isOpen ? "rotate-45 bg-primary text-white" : "",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  id={answerId}
                  className={[
                    "overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
                    isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
                  ].join(" ")}
                >
                  <p className="max-w-[780px] px-4 pb-5 pl-[44px] text-[15px] leading-[1.5] text-cyprus/68 md:px-5 md:pb-5 md:pl-[68px]">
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
