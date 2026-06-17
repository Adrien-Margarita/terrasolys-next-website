"use client";

import React from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ServiceGalleryImage = {
  alt: string;
  caption: string;
  label: string;
  src: ImageProps["src"];
};

type ServiceImageGallerySectionProps = {
  copy: string;
  images: ServiceGalleryImage[];
  kicker?: string;
  title: string;
};

export default function ServiceImageGallerySection({
  copy,
  images,
  kicker = "Réalisations",
  title,
}: ServiceImageGallerySectionProps) {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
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
        .from("[data-service-gallery-kicker]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          "[data-service-gallery-title]",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2",
        )
        .from(
          "[data-service-gallery-copy]",
          {
            y: 24,
            opacity: 0,
            duration: 0.58,
          },
          "-=0.36",
        )
        .from(
          "[data-service-gallery-image]",
          {
            y: 52,
            opacity: 0,
            scale: 0.97,
            duration: 0.74,
            stagger: 0.1,
          },
          "-=0.26",
        );
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-white px-[19px] py-[94px] text-cyprus md:px-[64px] md:py-[124px]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cyprus/10" />
      <div className="mx-auto grid w-[1524px] max-w-full gap-10 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.86fr)] lg:items-end lg:gap-16">
        <div>
          <p
            data-service-gallery-kicker
            className="mb-5 text-[15px] font-semibold uppercase tracking-[0.22em] text-primary"
          >
            {kicker}
          </p>
          <h2
            data-service-gallery-title
            className="max-w-[660px] text-[clamp(38px,4.8vw,82px)] font-semibold leading-[1.02] tracking-[clamp(-0.55px,-0.035vw,-0.18px)]"
          >
            {title}
          </h2>
          <p
            data-service-gallery-copy
            className="mt-6 max-w-[560px] text-[clamp(17px,1.1vw,21px)] leading-[1.48] text-cyprus/66"
          >
            {copy}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {images.map((image, index) => (
            <figure
              data-service-gallery-image
              key={image.label}
              className={[
                "group relative overflow-hidden rounded-[22px] border border-cyprus/8 bg-mist shadow-[0_22px_70px_rgba(11,33,49,0.09)]",
                index === 0 ? "md:translate-y-8" : "",
              ].join(" ")}
            >
              <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 38vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyprus/62 via-cyprus/12 to-transparent" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {image.label}
                </p>
                <p className="mt-2 max-w-[360px] text-[clamp(20px,1.5vw,28px)] font-semibold leading-[1.05]">
                  {image.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
