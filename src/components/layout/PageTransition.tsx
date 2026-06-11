"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type PageTransitionProps = {
  children: React.ReactNode;
};

export default function PageTransition({ children }: PageTransitionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const timelineRef = React.useRef<gsap.core.Timeline | null>(null);
  const isTransitioningRef = React.useRef(false);
  const pendingNavigationRef = React.useRef(false);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const overlay = overlayRef.current;
    const line = lineRef.current;
    if (!overlay || !line) return;

    gsap.set(overlay, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
  }, []);

  const coverPage = React.useCallback(() => {
    const overlay = overlayRef.current;
    const line = lineRef.current;
    if (!overlay || !line) return Promise.resolve();

    timelineRef.current?.kill();

    return new Promise<void>((resolve) => {
      timelineRef.current = gsap
        .timeline({
          defaults: {
            ease: "power3.inOut",
          },
          onComplete: resolve,
        })
        .set(overlay, { clipPath: "inset(0% 0% 0% 0%)" })
        .set(line, { scaleX: 0, transformOrigin: "left center" })
        .to(line, { scaleX: 0.24, duration: 0.24 });
    });
  }, []);

  const revealPage = React.useCallback(() => {
    const overlay = overlayRef.current;
    const line = lineRef.current;
    if (!overlay || !line) return;

    timelineRef.current?.kill();

    timelineRef.current = gsap
      .timeline({
        defaults: {
          ease: "power3.inOut",
        },
        onComplete: () => {
          gsap.set(overlay, { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
          isTransitioningRef.current = false;
          ScrollTrigger.refresh();
        },
      })
      .set(overlay, { clipPath: "inset(0% 0% 0% 0%)" })
      .set(line, { scaleX: 0.24, transformOrigin: "left center" })
      .to(line, { scaleX: 1, duration: 0.62 })
      .to(overlay, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.82 }, "-=0.12");
  }, []);

  React.useEffect(() => {
    if (!pendingNavigationRef.current) return;

    pendingNavigationRef.current = false;
    revealPage();
  }, [pathname, revealPage]);

  React.useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const handleClickCapture = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      const current = new URL(window.location.href);

      if (destination.origin !== current.origin) return;
      if (destination.pathname === current.pathname && destination.search === current.search) return;

      event.preventDefault();
      event.stopPropagation();
      event.nativeEvent.stopImmediatePropagation();

      if (isTransitioningRef.current) return;

      isTransitioningRef.current = true;

      coverPage().then(() => {
        pendingNavigationRef.current = true;
        router.push(`${destination.pathname}${destination.search}${destination.hash}`);
      });
    },
    [coverPage, router],
  );

  return (
    <div className="contents" onClickCapture={handleClickCapture}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        className="pointer-events-none fixed inset-0 z-[11000] flex items-center justify-center overflow-hidden bg-cyprus text-white"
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
    </div>
  );
}
