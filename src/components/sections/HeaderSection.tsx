"use client";

import React from "react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoEnervia from "@/app/images/logo-enervia.webp";

const navigation = [
  { label: "À propos", href: "/a-propos" },
  { label: "Construction", href: "/services/construction-batiment-agricole-photovoltaique" },
  { label: "Toiture", href: "/services/renovation-toiture-photovoltaique" },
  { label: "Ombrière", href: "/services/ombriere-photovoltaique" },
  { label: "Centrale au sol", href: "/services/centrale-sol-photovoltaïque" },
];

export default function HeaderSection() {
  const rootRef = React.useRef<HTMLElement>(null);
  const shellRef = React.useRef<HTMLDivElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const ctaRef = React.useRef<HTMLAnchorElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const timeout = window.setTimeout(() => setIsOpen(false), 0);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  React.useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 12);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  React.useEffect(() => {
    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-header-shell]", {
          y: -24,
          opacity: 0,
          duration: 0.72,
        })
        .from(
          "[data-nav-link]",
          {
            duration: 0.38,
            stagger: 0.055,
          },
          "-=0.36",
        )
        .from(
          "[data-header-cta]",
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.42,
          },
          "-=0.26",
        );
    }, rootRef);

    return () => context.revert();
  }, []);

  React.useEffect(() => {
    const shell = shellRef.current;
    const nav = navRef.current;
    const shellMaxWidth = isScrolled ? 1040 : 1524;

    if (!shell || !nav) return;

    const shellTween = gsap.to(shell, {
      maxWidth: shellMaxWidth,
      paddingLeft: isScrolled ? 12 : 16,
      paddingRight: isScrolled ? 12 : 16,
      duration: 0.58,
      ease: "power4.out",
      overwrite: "auto",
    });

    const navTween = gsap.to(nav, {
      opacity: 1,
      scale: isScrolled ? 0.96 : 1,
      duration: 0.46,
      ease: "power3.out",
      pointerEvents: "auto",
      overwrite: "auto",
    });

    return () => {
      shellTween.kill();
      navTween.kill();
    };
  }, [isScrolled]);

  React.useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    const hoverIn = () => {
      gsap.to(cta, {
        y: -2,
        scale: 1.015,
        duration: 0.28,
        ease: "power3.out",
      });
    };

    const hoverOut = () => {
      gsap.to(cta, {
        y: 0,
        scale: 1,
        duration: 0.38,
        ease: "power3.out",
      });
    };

    cta.addEventListener("mouseenter", hoverIn);
    cta.addEventListener("mouseleave", hoverOut);

    return () => {
      cta.removeEventListener("mouseenter", hoverIn);
      cta.removeEventListener("mouseleave", hoverOut);
    };
  }, []);

  React.useEffect(() => {
    const context = gsap.context(() => {
      gsap.to(panelRef.current, {
        clipPath: isOpen
          ? "inset(0% 0% 0% 0% round 24px)"
          : "inset(0% 0% 100% 0% round 24px)",
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : -8,
        duration: 0.5,
        ease: "power4.out",
        pointerEvents: isOpen ? "auto" : "none",
      });

      gsap.to("[data-mobile-link]", {
        y: isOpen ? 0 : -12,
        opacity: isOpen ? 1 : 0,
        duration: isOpen ? 0.4 : 0.16,
        stagger: isOpen ? 0.05 : 0,
        ease: "power3.out",
      });
    }, rootRef);

    return () => context.revert();
  }, [isOpen]);

  return (
    <header
      ref={rootRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-[19px] py-4 md:px-[64px]"
    >
      <div
        ref={shellRef}
        data-header-shell
        className={[
          "pointer-events-auto mx-auto flex h-[68px] max-w-[1524px] items-center justify-between overflow-hidden rounded-full border px-3 transition-colors duration-300 md:px-4",
          "border-white/60 bg-white/85 shadow-[0_18px_60px_rgba(11,33,49,0.18)] backdrop-blur-xl",
        ].join(" ")}
      >
        <Link
          href="/"
          aria-label="Accueil Enervia"
          className="group flex h-12 items-center rounded-full bg-white px-3 outline-none transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <Image
            src={logoEnervia}
            alt="Enervia"
            priority
            className="h-auto w-[132px] md:w-[150px]"
          />
        </Link>

        <nav
          ref={navRef}
          aria-label="Navigation principale"
          className={[
            "hidden h-11 shrink-0 items-center overflow-hidden rounded-full border p-1 transition-colors duration-300 lg:flex",
            "border-cyprus/10 bg-cyprus/5",
          ].join(" ")}
        >
          {navigation.map((item) => (
            <Link
              data-nav-link
              key={item.href}
              href={item.href}
              className={[
                "group relative grid h-9 place-items-center overflow-hidden rounded-full text-[15px] font-medium leading-[1] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                isScrolled ? "px-3" : "px-4",
                "text-cyprus/70 hover:text-cyprus",
              ].join(" ")}
            >
              <span className="relative z-10 block translate-y-px">{item.label}</span>
              <span
                className={[
                  "absolute inset-0 scale-90 rounded-full opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100",
                    "bg-primary/10",
                ].join(" ")}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            ref={ctaRef}
            data-header-cta
            href="/contact"
            className="group relative hidden h-11 items-center overflow-hidden rounded-full bg-primary px-5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(32,65,135,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/55 sm:inline-flex"
          >
            <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-cyprus transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-[1px]">
              Contact
            </span>
          </Link>

          <button
            type="button"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
            className={[
              "grid size-11 place-items-center rounded-full border transition-colors duration-300 lg:hidden",
              "border-cyprus/10 bg-white text-cyprus",
            ].join(" ")}
          >
            <span className="relative block size-5" aria-hidden="true">
              <span
                className={[
                  "absolute left-0 top-[6px] h-0.5 w-5 rounded-full bg-current transition duration-300",
                  isOpen ? "translate-y-[4px] rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition duration-300",
                  isOpen ? "-translate-y-[4px] -rotate-45" : "",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        className="pointer-events-auto mx-auto mt-3 max-w-[1524px] rounded-[24px] border border-white/70 bg-white/92 p-3 opacity-0 shadow-[0_18px_60px_rgba(11,33,49,0.18)] backdrop-blur-xl lg:hidden"
        style={{ clipPath: "inset(0% 0% 100% 0% round 24px)" }}
      >
        <nav aria-label="Navigation mobile" className="grid gap-1">
          {navigation.map((item) => (
            <Link
              data-mobile-link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="rounded-[18px] px-4 py-3 text-[17px] font-medium text-cyprus transition hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              {item.label}
            </Link>
          ))}
          <Link
            data-mobile-link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-[18px] bg-primary px-4 py-3 text-[17px] font-semibold text-white transition hover:bg-cyprus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Étudier mon projet
          </Link>
        </nav>
      </div>
    </header>
  );
}
