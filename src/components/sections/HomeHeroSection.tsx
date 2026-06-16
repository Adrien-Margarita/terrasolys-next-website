"use client";

import LocomotiveScrollContext from "@/components/contexts/LocomotiveScrollContext";
import React from "react";
import Title from "@/components/ui/Title";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HomeHeroSection() {
  gsap.registerPlugin(ScrollTrigger);

  const { locomotive } = React.useContext(LocomotiveScrollContext);

  const videoWrapper = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);

  React.useLayoutEffect(() => {
    const lines = document.querySelectorAll(".app_home_hero_section_title > span > span");

    gsap.set(lines, { y: 28, opacity: 0 });

    gsap.timeline({ defaults: { ease: "power4.out" } }).to(lines, {
      y: 0,
      opacity: 1,
      duration: 0.82,
      stagger: 0.1,
      onComplete: () => {
        gsap.set(lines, { clearProps: "transform,opacity" });
      }
    });
  }, []);

  React.useEffect(() => {
    const scaleX = 1 - (128 / (videoWrapper.current?.getBoundingClientRect().width || 1));
    const scaleY = 1 - (128 / (videoWrapper.current?.getBoundingClientRect().height || 1));

    gsap.timeline({
      scrollTrigger: {
        trigger: videoWrapper.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    }).to(videoWrapper.current, {
      borderRadius: 15,
      scaleX,
      scaleY,
      ease: "none"
    }).to(video.current, {
      scaleX: 1 / scaleX,
      scaleY: 1 / scaleY,
      ease: "none"
    }, "<");
  }, []);

  return (
    <div className="relative flex flex-col justify-center items-center px-[19px] md:px-[64px] py-[106px] min-h-screen bg-cyprus">
      <div ref={videoWrapper} className="absolute top-0 left-0 size-full origin-top overflow-hidden">
        <video
          ref={video}
          src="/videos/enervia.mp4"
          muted={true}
          autoPlay={true}
          playsInline
          loop={true}
          className="size-full object-cover object-center origin-top"
        />
      </div>
      <div className="absolute top-0 left-0 size-full bg-gradient-to-b from-cyprus/55 via-cyprus/40 to-cyprus/20" />
      <div className="relative mb-[28px] md:mb-[52px] w-[1524px] max-w-full">
        <Title
          as="h1"
          elements={[
            { text: "Des " },
            { text: "bâtiments agricoles", colored: true },
            { text: ", porteurs d'énergie" }
          ]}
          className="absolute size-0 overflow-hidden"
        />
        <p className="app_home_hero_section_title text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)] text-[clamp(36px,10.8vw,82px)] tracking-[clamp(-0.45px,-0.03vw,-0.12px)] leading-[1.08] md:text-[clamp(58px,8vw,74px)] md:leading-[1.06] lg:text-[clamp(38px,6.72vw,129px)] lg:leading-[0.98] text-center">
          <span className="relative block overflow-visible lg:hidden">
            <span className="block">
              <span>Des </span>
              <span className="text-primary">
                bâtiments
              </span>
              <span>,</span>
            </span>
          </span>
          <span className="relative block overflow-visible lg:hidden">
            <span className="block">
              porteurs
            </span>
          </span>
          <span className="relative block overflow-visible lg:hidden">
            <span className="block">
              d&apos;énergie
            </span>
          </span>
          <span className="relative hidden overflow-visible lg:block">
            <span className="block">
              <span>Des </span>
              <span className="text-primary">bâtiments</span>
              <span>,</span>
            </span>
          </span>
          <span className="relative hidden overflow-visible lg:block">
            <span className="block">
              porteurs d&apos;énergie
            </span>
          </span>
        </p>
      </div>
      <div className="relative w-[1220px] max-w-full">
        <p className="text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)] text-[clamp(22px,1.67vw,32px)] leading-[clamp(26px,1.98vw,38px)] text-center">
          Enervia accompagne les exploitations agricoles, les centres équestres, les collectivités dans la réalisation <br />de bâtiments financés via investisseurs solaires, adaptés à leurs usages.
        </p>
      </div>
      <button
        onClick={() => {
          locomotive?.scrollTo(
            document.documentElement.clientHeight
          );
        }}
        className="absolute lg:hidden font-medium text-white text-[17px] leading-[20px] bottom-[32px] left-1/2 -translate-x-1/2"
      >
        Découvrir&nbsp;&darr;
      </button>
    </div>
  );
}
