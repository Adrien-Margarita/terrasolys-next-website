import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Enervia : éditeur, responsable de publication, hébergement, propriété intellectuelle et contact.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

const legalSections = [
  {
    title: "Éditeur du site",
    content: [
      "ENERVIA SRO",
      "Tichá 40a, 81102 Bratislava, Slovaquie",
      "IČO : 54 703 051",
      "DIČ : 2121760806",
      "TVA intracommunautaire : SK2121760806",
      "Téléphone : 09 71 59 12 40",
      "Email : contact@enervia.org",
    ],
  },
  {
    title: "Directeur de la publication",
    content: ["Alain Pernel-Delacroix, Président-directeur général d'ENERVIA SRO."],
  },
  {
    title: "Hébergement",
    content: [
      "Le site est hébergé par Vercel Inc.",
      "Vercel fournit l'infrastructure technique de déploiement, d'hébergement et de diffusion du site.",
      "Site web : https://vercel.com",
    ],
  },
  {
    title: "Propriété intellectuelle",
    content: [
      "L'ensemble des contenus présents sur ce site, incluant notamment les textes, images, vidéos, éléments graphiques, logos, mises en page et animations, est protégé par le droit de la propriété intellectuelle.",
      "Toute reproduction, représentation, modification, adaptation ou exploitation, totale ou partielle, sans autorisation écrite préalable d'ENERVIA SRO est interdite.",
    ],
  },
  {
    title: "Responsabilité",
    content: [
      "ENERVIA SRO s'efforce de fournir des informations exactes et à jour. Toutefois, les informations présentes sur le site sont fournies à titre indicatif et ne constituent pas un engagement contractuel.",
      "ENERVIA SRO ne saurait être tenue responsable d'une interruption du site, d'une erreur, d'une omission ou d'un dommage lié à l'utilisation des informations diffusées.",
    ],
  },
  {
    title: "Données personnelles",
    content: [
      "Les données personnelles collectées via le formulaire de contact sont traitées afin de répondre aux demandes envoyées par les utilisateurs.",
      "Pour plus d'informations sur le traitement des données, les cookies, les droits RGPD et les modalités de contact, consultez la politique de confidentialité.",
    ],
  },
];

export default function LegalNoticePage() {
  return (
    <main className="bg-mist text-cyprus">
      <section className="relative overflow-hidden bg-cyprus px-[19px] pb-20 pt-[144px] text-white md:px-[64px] md:pb-28 md:pt-[168px]">
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(108,141,214,0.28)_0%,transparent_34%,rgba(255,255,255,0.08)_70%,transparent_100%)]" />
        <div className="relative z-10 mx-auto w-[1120px] max-w-full">
          <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62">
            Informations légales
          </p>
          <h1 className="max-w-[920px] text-[clamp(48px,6vw,112px)] font-semibold leading-[0.96] tracking-[-0.045em]">
            Mentions légales
          </h1>
          <p className="mt-7 max-w-[720px] text-[20px] leading-[1.45] text-white/72">
            Retrouvez les informations relatives à l&apos;éditeur du site, à son
            responsable de publication, à l&apos;hébergement et à l&apos;utilisation des contenus.
          </p>
        </div>
      </section>

      <section className="px-[19px] py-20 md:px-[64px] md:py-28">
        <div className="mx-auto grid w-[1120px] max-w-full gap-6">
          {legalSections.map((section) => (
            <article
              key={section.title}
              className="rounded-[18px] border border-cyprus/10 bg-white p-6 shadow-[0_22px_70px_rgba(11,33,49,0.08)] md:p-8"
            >
              <h2 className="text-[clamp(28px,2.6vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {section.title}
              </h2>
              <div className="mt-5 grid gap-3 text-[17px] leading-[1.6] text-cyprus/68">
                {section.content.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </article>
          ))}

          <article className="rounded-[18px] border border-cyprus/10 bg-cyprus p-6 text-white md:p-8">
            <h2 className="text-[clamp(28px,2.6vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
              Confidentialité
            </h2>
            <p className="mt-5 max-w-[760px] text-[17px] leading-[1.6] text-white/68">
              La politique de confidentialité détaille les traitements de données
              personnelles, les cookies, les prestataires utilisés et les droits RGPD.
            </p>
            <Link
              href="/politique-confidentialite"
              className="mt-7 inline-flex rounded-full bg-primary px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-white hover:text-cyprus"
            >
              Lire la politique de confidentialité
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
