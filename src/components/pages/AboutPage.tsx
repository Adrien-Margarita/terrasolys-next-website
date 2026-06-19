"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutAudiencesSection from "@/components/sections/about/AboutAudiencesSection";
import AboutCapacitySection from "@/components/sections/about/AboutCapacitySection";
import AboutExpertiseSection from "@/components/sections/about/AboutExpertiseSection";
import AboutFinalCtaSection from "@/components/sections/about/AboutFinalCtaSection";
import AboutHeroSection from "@/components/sections/about/AboutHeroSection";
import AboutMethodSection from "@/components/sections/about/AboutMethodSection";
import AboutOrganizationSection from "@/components/sections/about/AboutOrganizationSection";
import AboutPresenceSection from "@/components/sections/about/AboutPresenceSection";
import AboutPerspectivesSection from "@/components/sections/about/AboutPerspectivesSection";
import AboutRiskSection from "@/components/sections/about/AboutRiskSection";

export default function AboutPage() {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-about-hero-badge]", { y: 16, opacity: 0, duration: 0.5 })
        .from(
          "[data-about-title-line] > span",
          { yPercent: 105, duration: 0.78, stagger: 0.07 },
          "-=0.16",
        )
        .from(
          "[data-about-hero-copy], [data-about-action], [data-about-dashboard]",
          { y: 24, opacity: 0, duration: 0.58, stagger: 0.07 },
          "-=0.34",
        );

      gsap.fromTo(
        "[data-about-hero-image]",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-about-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-about-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 78%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-about-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 32,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 76%",
            once: true,
          },
        });
      });

      media.add("(min-width: 1024px)", () => {
        const pinTriggers = gsap
          .utils
          .toArray<HTMLElement>("[data-about-pin-section]")
          .map((section) =>
            ScrollTrigger.create({
              trigger: section,
              start: "top top",
              end: "+=62%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }),
          );

        return () => pinTriggers.forEach((trigger) => trigger.kill(true));
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={rootRef} className="overflow-x-clip bg-mist text-cyprus">
      <AboutHeroSection />
      <AboutExpertiseSection />
      <AboutMethodSection />
      <AboutOrganizationSection />
      <AboutPresenceSection />
      <AboutCapacitySection />
      <AboutRiskSection />
      <AboutAudiencesSection />
      <AboutPerspectivesSection />
      <AboutFinalCtaSection />
    </main>
  );
}
