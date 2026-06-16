import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import backgroundImage from "@/app/images/champs-solaires.webp";
import logoEnerviaFull from "@/app/images/logo-enervia-full.webp";

export const metadata: Metadata = {
  title: "Page introuvable",
  description:
    "La page demandée est introuvable. Revenez vers les services photovoltaïques Enervia ou contactez l'équipe.",
};

const usefulLinks = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-cyprus px-[19px] py-[136px] text-white md:px-[64px] md:py-[160px]">
      <Image
        src={backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-30 size-full object-cover"
      />
      <div className="absolute inset-0 -z-20 bg-cyprus/72" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-cyprus via-cyprus/82 to-cyprus/22" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-2/3 bg-gradient-to-t from-cyprus to-transparent" />
      <p className="pointer-events-none absolute -right-[3vw] bottom-[-5vw] -z-10 text-[clamp(140px,28vw,420px)] font-semibold leading-none tracking-[-0.08em] text-white/[0.035]">
        404
      </p>

      <section className="mx-auto grid w-[1320px] max-w-full gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
        <div>
          <Image
            src={logoEnerviaFull}
            alt="ENERVIA"
            priority
            className="mb-9 h-auto w-[176px] rounded-[14px] bg-white/92 px-4 py-3 shadow-[0_18px_54px_rgba(0,0,0,0.16)] md:w-[220px]"
          />
          <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62">
            Page introuvable
          </p>
          <h1 className="max-w-[980px] text-[clamp(46px,6.4vw,120px)] font-semibold leading-[0.95] tracking-[clamp(-0.7px,-0.045vw,-0.25px)]">
            Cette page ne produit plus d&apos;énergie.
          </h1>
          <p className="mt-8 max-w-[720px] text-[clamp(19px,1.35vw,26px)] leading-[1.45] text-white/72">
            L&apos;adresse demandée n&apos;existe pas ou a été déplacée. Vous pouvez
            revenir vers les solutions photovoltaïques Enervia ou nous contacter
            pour cadrer votre projet.
          </p>
        </div>

        <div className="rounded-[18px] border border-white/16 bg-white/10 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-md md:p-6">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">
            Continuer
          </p>
          <div className="grid gap-3">
            {usefulLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between rounded-[14px] border border-white/12 bg-white/8 px-4 py-4 text-[17px] font-semibold text-white transition hover:border-white/28 hover:bg-white hover:text-cyprus"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="transition group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
