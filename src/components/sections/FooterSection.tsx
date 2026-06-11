import Image from "next/image";
import Link from "next/link";
import logoEnervia from "@/app/images/logo-enervia.webp";
import CookiePreferencesLink from "@/components/analytics/CookiePreferencesLink";

const serviceLinks = [
  {
    label: "Construction",
    href: "/services/construction-batiment-agricole-photovoltaique",
  },
  {
    label: "Rénovation toiture",
    href: "/services/renovation-toiture-photovoltaique",
  },
  {
    label: "Ombrière photovoltaïque",
    href: "/services/ombriere-photovoltaique",
  },
  {
    label: "Panneaux au sol",
    href: "/services/panneaux-sol-photovoltaiques",
  },
];

const siteLinks = [
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const contactLinks = [
  {
    label: "Appeler",
    value: "09 71 59 12 40",
    href: "tel:+33971591240",
    variant: "primary",
  },
  {
    label: "Envoyer un mail",
    value: "contact@enervia.org",
    href: "mailto:contact@enervia.org",
    variant: "secondary",
  },
];

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate min-h-[560px] overflow-hidden bg-cyprus px-[19px] pb-8 pt-16 text-white md:px-[64px] md:pt-20">
      <video
        muted
        autoPlay
        playsInline
        loop
        aria-hidden="true"
        preload="auto"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-100"
      >
        <source src="/videos/enervia.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-[1] bg-cyprus/28" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-cyprus via-cyprus/36 to-transparent" />
      <div className="absolute inset-0 z-[3] bg-gradient-to-r from-cyprus/92 via-cyprus/46 to-transparent" />

      <div className="relative z-10 mx-auto w-[1524px] max-w-full">
        <div className="grid gap-12 border-t border-white/12 pt-12 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-20">
          <div>
            <Link
              href="/"
              aria-label="Accueil Enervia"
              className="inline-flex h-11 items-center rounded-full bg-white px-3 transition hover:scale-[1.02]"
            >
              <Image
                src={logoEnervia}
                alt="Enervia"
                className="h-auto w-[118px]"
              />
            </Link>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.5] text-white/62">
              Construction, rénovation et valorisation photovoltaïque pour les
              bâtiments, toitures, parkings et surfaces professionnelles.
            </p>
          </div>

          <nav aria-label="Services" className="min-w-[220px]">
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
              Services
            </p>
            <ul className="grid gap-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[16px] text-white/64 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Navigation secondaire" className="min-w-[180px]">
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
              Navigation
            </p>
            <ul className="grid gap-3">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[16px] text-white/64 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Contact" className="min-w-[190px]">
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
              Contact
            </p>
            <ul className="grid gap-3">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={[
                      "group inline-flex w-full min-w-[190px] flex-col rounded-[16px] border px-4 py-3 transition",
                      link.variant === "primary"
                        ? "border-primary/40 bg-primary text-white hover:bg-white hover:text-cyprus"
                        : "border-white/14 bg-white/8 text-white hover:border-white/30 hover:bg-white hover:text-cyprus",
                    ].join(" ")}
                  >
                    <span className="text-[13px] font-semibold uppercase tracking-[0.12em] opacity-70">
                      {link.label}
                    </span>
                    <span className="mt-1 text-[15px] font-semibold leading-[1.25]">
                      {link.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 text-[14px] text-white/48 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Enervia. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className="transition hover:text-white">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="transition hover:text-white">
              Confidentialité
            </Link>
            <CookiePreferencesLink />
            <a
              href="https://www.octodev-creation.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Réalisé par Octo&apos;Dev Création
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
