"use client";

import React from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type PageTransitionProps = {
  children: React.ReactNode;
};

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const firstRender = React.useRef(true);

  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const overlay = overlayRef.current;
    const line = lineRef.current;
    if (!overlay || !line) return;

    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.inOut",
      },
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });

    if (firstRender.current) {
      firstRender.current = false;
      timeline
        .set(overlay, { yPercent: 0 })
        .set(line, { scaleX: 0, transformOrigin: "left center" })
        .to(line, { scaleX: 1, duration: 0.55 }, 0)
        .to(overlay, { yPercent: -101, duration: 0.9 }, 0.26);

      return () => {
        timeline.kill();
      };
    }

    timeline
      .set(overlay, { yPercent: 101 })
      .set(line, { scaleX: 0, transformOrigin: "left center" })
      .to(overlay, { yPercent: 0, duration: 0.54 })
      .to(line, { scaleX: 1, duration: 0.42 }, "-=0.22")
      .to(overlay, { yPercent: -101, duration: 0.74 }, "-=0.48");

    return () => {
      timeline.kill();
    };
  }, [pathname]);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-cyprus text-white"
      >
        <video
          src="/videos/enervia.mp4"
          muted
          autoPlay
          playsInline
          loop
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-cyprus/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-cyprus via-cyprus/70 to-cyprus/24" />
        <div className="relative z-10 w-[min(680px,calc(100%-38px))]">
          <p className="text-center text-[15px] font-medium uppercase tracking-[0.24em] text-white/66">
            Enervia
          </p>
          <div className="mt-6 h-px overflow-hidden bg-white/18">
            <div ref={lineRef} className="h-full w-full origin-left scale-x-0 bg-primary" />
          </div>
        </div>
      </div>
    </>
  );
}
