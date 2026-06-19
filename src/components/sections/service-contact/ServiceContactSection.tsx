"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CloudflareTurnstile from "@/components/forms/CloudflareTurnstile";

type FormStatus = "idle" | "sending" | "success" | "error";

type ServiceContactSectionProps = {
  kicker?: string;
  title: string;
  highlight: string;
  copy: string;
  projectType: "Centrale au sol" | "Construction" | "Ombrière" | "Rénovation toiture";
  serviceLabel: string;
  messagePlaceholder: string;
};

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export default function ServiceContactSection({
  kicker = "Demande d'étude",
  title,
  highlight,
  copy,
  projectType,
  serviceLabel,
  messagePlaceholder,
}: ServiceContactSectionProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = React.useState<FormStatus>("idle");
  const [formMessage, setFormMessage] = React.useState("");
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [turnstileResetKey, setTurnstileResetKey] = React.useState(0);

  React.useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 70%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        })
        .from("[data-service-contact-kicker]", { y: 18, opacity: 0, duration: 0.5 })
        .from(
          "[data-service-contact-title-line] > span",
          { yPercent: 105, duration: 0.74, stagger: 0.075 },
          "-=0.12",
        )
        .from(
          "[data-service-contact-copy], [data-service-contact-form]",
          { y: 38, opacity: 0, duration: 0.64, stagger: 0.08 },
          "-=0.28",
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

        return () => trigger.kill(true);
      });

      return () => media.revert();
    }, rootRef);

    return () => context.revert();
  }, []);

  const resetCaptcha = () => {
    setTurnstileToken("");
    setTurnstileResetKey((current) => current + 1);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const location = String(formData.get("location") || "").trim();
    const site = String(formData.get("site") || "").trim();
    const message = String(formData.get("message") || "").trim();

    setFormStatus("sending");
    setFormMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") || ""),
          phone: String(formData.get("phone") || ""),
          email: String(formData.get("email") || ""),
          projectType,
          message: [
            `Service concerné : ${serviceLabel}`,
            location ? `Localisation : ${location}` : "",
            site ? `Site / surface : ${site}` : "",
            "",
            message,
          ]
            .filter(Boolean)
            .join("\n"),
          company: String(formData.get("company") || ""),
          turnstileToken,
        }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "L'envoi a échoué.");
      }

      form.reset();
      resetCaptcha();
      setFormStatus("success");
      setFormMessage("Votre demande a bien été envoyée. Nous revenons vers vous rapidement.");
    } catch (error) {
      resetCaptcha();
      setFormStatus("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "L'envoi a échoué. Vous pouvez nous contacter par email.",
      );
    }
  };

  return (
    <section
      ref={rootRef}
      id="etude"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-cyprus px-[19px] py-[86px] text-white md:px-[64px] md:py-[96px] xl:py-5"
    >
      <div className="absolute -inset-px bg-[linear-gradient(135deg,rgba(32,65,135,0.26)_0%,rgba(11,33,49,0.82)_42%,rgba(11,33,49,0.92)_100%)]" />
      <p className="pointer-events-none absolute -right-[4vw] bottom-[-3vw] text-[clamp(96px,22vw,360px)] font-semibold leading-none tracking-[-0.08em] text-white/[0.05]">
        ÉTUDE
      </p>

      <div className="relative z-10 mx-auto grid w-[1524px] max-w-full gap-8 xl:grid-cols-[minmax(0,0.86fr)_minmax(520px,0.58fr)] xl:items-center xl:gap-14">
        <div>
          <p
            data-service-contact-kicker
            className="mb-5 text-[14px] font-semibold uppercase tracking-[0.22em] text-primary"
          >
            {kicker}
          </p>
          <h2 className="max-w-[940px] text-[clamp(38px,5vw,82px)] font-semibold leading-[1.02] tracking-[clamp(-0.55px,-0.035vw,-0.18px)]">
            <span
              data-service-contact-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block">{title}</span>
            </span>
            <span
              data-service-contact-title-line
              className="relative block overflow-hidden pb-[0.1em]"
            >
              <span className="block text-primary">{highlight}</span>
            </span>
          </h2>
          <p
            data-service-contact-copy
            className="mt-6 max-w-[720px] text-[clamp(17px,1.12vw,22px)] leading-[1.48] text-white/70"
          >
            {copy}
          </p>
        </div>

        <form
          data-service-contact-form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-[18px] bg-white p-5 text-cyprus shadow-[0_30px_84px_rgba(0,0,0,0.22)] md:p-6 xl:p-5"
        >
          <div className="absolute inset-x-0 top-0 h-2 bg-primary" />
          <div className="mb-4 border-b border-cyprus/10 pb-3">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">
              {serviceLabel}
            </p>
            <h3 className="mt-2 text-[clamp(25px,1.85vw,34px)] font-semibold leading-[1.04] tracking-[-0.035em]">
              Décrivez votre projet.
            </h3>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Nom</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                className="h-[44px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Téléphone</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                className="h-[44px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
              />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-[44px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Localisation</span>
              <input
                name="location"
                type="text"
                placeholder="Commune, département"
                className="h-[44px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Site concerné</span>
              <input
                name="site"
                type="text"
                placeholder="Surface, bâtiment, parking..."
                className="h-[44px] rounded-[10px] border border-cyprus/10 bg-mist px-4 text-[16px] outline-none transition focus:border-primary focus:bg-white"
              />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="text-[14px] font-semibold text-cyprus/70">Message</span>
              <textarea
                name="message"
                rows={3}
                required
                className="min-h-[104px] resize-none rounded-[10px] border border-cyprus/10 bg-mist px-4 py-3 text-[16px] outline-none transition focus:border-primary focus:bg-white"
                placeholder={messagePlaceholder}
              />
            </label>
            <label className="hidden">
              <span>Entreprise</span>
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="mt-3 min-h-[62px]">
            <CloudflareTurnstile
              siteKey={turnstileSiteKey}
              resetKey={turnstileResetKey}
              onVerify={setTurnstileToken}
            />
          </div>

          <div className="mt-3 flex flex-col gap-3 border-t border-cyprus/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[330px] text-[13px] leading-[1.4] text-cyprus/54">
              Votre demande sera envoyée à contact@enervia.org avec le service concerné.
            </p>
            <button
              type="submit"
              disabled={
                formStatus === "sending" || (Boolean(turnstileSiteKey) && !turnstileToken)
              }
              className="group relative inline-flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cyprus px-6 text-[16px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <span className="relative">
                {formStatus === "sending" ? "Envoi en cours..." : "Envoyer ma demande"}
              </span>
            </button>
          </div>

          {formMessage ? (
            <p
              role="status"
              className={[
                "mt-4 rounded-[10px] px-4 py-3 text-[14px] leading-[1.45]",
                formStatus === "success"
                  ? "bg-primary/10 text-cyprus"
                  : "bg-red-50 text-red-700",
              ].join(" ")}
            >
              {formMessage}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
