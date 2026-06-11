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

  React.useEffect(() => {
    const lines = document.querySelectorAll(".app_home_hero_section_title > span > span");

    gsap.timeline().to(lines, {
      yPercent: -100,
      stagger: 0.1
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
      <div className="absolute top-0 left-0 size-full bg-cyprus/60" />
      <div className="relative mb-[32px] md:mb-[64px] w-[1524px] max-w-full">
        <Title
          as="h1"
          elements={[
            { text: "Des " },
            { text: "bâtiments agricoles", colored: true },
            { text: ", porteurs d'énergie" }
          ]}
          className="absolute size-0 overflow-hidden"
        />
        <p className="app_home_hero_section_title text-white text-[clamp(36px,10.8vw,82px)] tracking-[clamp(-0.45px,-0.03vw,-0.12px)] leading-[1.18] md:text-[clamp(58px,8vw,74px)] md:leading-[1.12] lg:text-[clamp(38px,6.72vw,129px)] lg:leading-[clamp(51px,8.13vw,156px)] text-center">
          <span className="relative block lg:hidden overflow-hidden py-[0.16em]">
            <span className="block translate-y-full">
              <span>Des </span>
              <span className="text-primary">
                bâtiments
              </span>
              <span>,</span>
            </span>
          </span>
          <span className="relative block lg:hidden overflow-hidden py-[0.16em]">
            <span className="block translate-y-full">
              agricoles porteurs
            </span>
          </span>
          <span className="relative block lg:hidden overflow-hidden py-[0.16em]">
            <span className="block translate-y-full">
              d&apos;énergie
            </span>
          </span>
          <span className="relative hidden lg:block mb-[clamp(-27px,-1.41vw,0px)] overflow-hidden">
            <span className="block translate-y-full">
              <span>Des </span>
              <span className="text-primary">bâtiments agricoles</span>
              <span>,</span>
            </span>
          </span>
          <span className="relative hidden lg:block mb-[clamp(-27px,-1.41vw,0px)] overflow-hidden">
            <span className="block translate-y-full">
              porteurs d&apos;énergie
            </span>
          </span>
        </p>
      </div>
      <div className="relative w-[892px] max-w-full">
        <p className="text-white text-[clamp(22px,1.67vw,32px)] leading-[clamp(26px,1.98vw,38px)] text-center">
          Enervia accompagne les exploitations agricoles dans la création <br />de bâtiments photovoltaïques adaptés à leurs usages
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
